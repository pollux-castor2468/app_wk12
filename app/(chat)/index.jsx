import { FlatList, Pressable, StyleSheet, Text, View, TextInput, ActivityIndicator, KeyboardAvoidingView } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import React, { useRef, useState} from 'react';
import Header from '../../components/Header.jsx';
import useThemeStore from '../../store/useThemeStore.js';
import { white, orange, green } from '../../colors/theme.js';
import { sendGroqChat } from '../../services/groqChatService.js';
import useChatStore from '../../store/useChatStore.js';

//給這個ai定義一個系統訊息，每次聊天會放入API的第一個訊息
const SYSTEM_PROMPT = {
  role: 'system',
  content:
    '你是一位友善的助理，請用繁體中文（台灣用語）簡潔、有條理地回答。',
};

export default function DiaryListScreen() {
  //color
  const modes = useThemeStore((state) => state.modes);
  const mode = () => {
    if(modes === "white") { return white; }
    else if(modes === "orange") { return orange; }
    else if(modes === "green") { return green; }
  }

  //儲存列表參考? 能呼叫scrollToEnd()
  const listRef = useRef(null);
  const [rows, setRows] = useState([]);             //保存聊天紀錄
  const [input, setInput] = useState('');           //輸入中的文字
  const [sending, setSending] = useState(false);    //判斷是否在傳送中
  const [error, setError] = useState(null);         //如果API失敗會保存錯誤訊息
  const chat = useChatStore((state) => state.chat); //儲存
  const updatechat = useChatStore((state) => state.updateChat);
  
  //傳送對話
  async function send() {
    const trimmed = input.trim();
    if (!trimmed || sending) return;

    setError(null);  //清除錯誤訊息
    setInput('');    //清除輸入框內的文字
    const userRow = { role: 'user', content: trimmed };  //建立一個新的使用者訊息
    const nextRows = [...rows, userRow];                 //加入陣列rows
    setRows(nextRows);
    setSending(true);  //傳送狀態

    //這是要傳給API的訊息陣列 (包含目前所有聊天內容?)
    const apiMessages = [SYSTEM_PROMPT, ...nextRows];

    try {
      //傳給API了，會收到回覆
      const reply = await sendGroqChat(apiMessages);
      //把ai給的訊息也加入訊息陣列
      setRows((r) => [...r, { role: 'assistant', content: reply }]);
    } catch (e) {
      const message = e instanceof Error ? e.message : '發生錯誤';
      setError(message);
    } finally {
      setSending(false);
    }
  }

  //訊息串顯示，左邊是ai，右邊是自己
  function renderItem({ item }) {
    const isUser = item.role === 'user';
    return (
      <View style={{alignItems: `${isUser ? 'flex-end' : 'flex-start'}`,}}>
        <View style={[styles.list, {backgroundColor: `${isUser ? mode().pressed : mode().background}`}]} >
          <Text>{item.content}</Text>
        </View>
      </View>
    );
  }


  return (
      <View style={[styles.header, { backgroundColor: mode().background }]}>
        {/* <Header length={5} /> */}
        {/* <Text>{modes}</Text> */}

        {/* 聊天紀錄區 */}
        <Text>- 聊天區 -</Text>

        <FlatList
          ref={listRef}
          data={rows}
          keyExtractor={(_, index) => String(index)}
          renderItem={renderItem}
          contentContainerStyle={[styles.chatArea , { backgroundColor: mode().diaryItem }]}
          onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
          ListEmptyComponent={
            <View style={{flex: 1, alignItems: 'center',}}>
              <Text style={{color: 'gray', paddingBottom: 5,}}>我是一位友善的助理</Text>
              <Text style={{color: 'gray',}}>輸入訊息開始與我聊天</Text>
            </View>
          }
        />

        {/* 錯誤訊息區 */}
        {error ? (
          <View>
            <Text style={{color: 'red',}}>{error}</Text>
          </View>
        ) : null}

        {/* 文字輸入&發送按鈕區 */}
        <View style={[styles.sendArea, {backgroundColor: mode().diaryItem}]}>
          <TextInput
            placeholder="輸入訊息…"
            placeholderTextColor="#9CA3AF"
            value={input}
            onChangeText={setInput}
            multiline
            editable={!sending}
            onSubmitEditing={send}
            blurOnSubmit={false}
            style={styles.input}
          />
          <Pressable
            onPress={send}
            disabled={sending || !input.trim()}
            style={[
              styles.sendBottom,
              { backgroundColor: sending || !input.trim() ? mode().background : mode().pressed },
            ]}
          >
            {sending ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <Text className="text-white font-medium">送出</Text>
            )}
          </Pressable>
        </View>

      </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flex: 1,
    padding: 10,
    paddingLeft: 15,
    // alignItems: 'center',
    // paddingBottom: 600,
    // backgroundColor: '#eee',
  },
  subtitle: {
    marginTop: 10,
    fontSize: 20,
  },
  list: {
    padding: 10,
    width: '70%',
    margin: 5,
    borderRadius: 10,
  },
  chatArea: {
    flexGrow: 1,
    padding: 10,
    paddingTop: 20,
    borderRadius: 10,
    // width: '95%',
  },
  sendArea: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    // backgroundColor: '#fff',
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 5,
    marginTop: 10,
    marginBottom: 10,
  },
  sendBottom: {
    // paddingVertical: 10,
    // paddingHorizontal: 14,
    borderRadius: 5,
    padding: 10,
    margin: 5,
    borderColor: 'gray',
    borderWidth: 1,
  },
  input: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 8,
    color: 'gray',
  },
});