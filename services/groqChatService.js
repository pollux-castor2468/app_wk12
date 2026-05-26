//這也是從老師的wk12範例裡拉過來的，要記得修改API KEY
import axios from 'axios';

//groq API的網址?
const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
//要使用的模型名稱，8b才不會太快把免費額度用完
const DEFAULT_MODEL = 'llama-3.1-8b-instant';

//message應該是要傳給ai的訊息
export async function sendGroqChat(messages) {
    //一樣從.env拿API KEY
  const key = process.env.EXPO_PUBLIC_GROQ_API_KEY;
  if (!key) {
    throw new Error('缺少 EXPO_PUBLIC_GROQ_API_KEY');
  }

  //開始執行API呼叫，發出post請求(不是get)
  try {
    const { data } = await axios.post(
      GROQ_URL,
      { model: DEFAULT_MODEL, messages },
      {
        headers: {
          Authorization: `Bearer ${key}`,
          'Content-Type': 'application/json',
        },
        timeout: 120_000,
      }
    );
    //取出API回應的文字內容
    const content = data?.choices?.[0]?.message?.content;
    if (typeof content !== 'string' || !content.trim()) {
      throw new Error('回應格式異常');
    }
    return content.trim();
  } catch (e) {
    if (axios.isAxiosError(e)) {
      const msg =
        e.response?.data?.error?.message ||
        e.message ||
        `請求失敗（${e.response?.status ?? '?'}）`;
      throw new Error(msg);
    }
    throw e;
  }
}