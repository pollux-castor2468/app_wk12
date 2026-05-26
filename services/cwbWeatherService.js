//從老師的wk12範例裡來的，要記得修改API KEY
import axios from 'axios';  //非同步，記得要pnpm add axios

//去中央氣象屬取得API (登入/註冊 -> 取得授權碼(PAI KEY) -> 取得API -> 把Authorization=API KEY去掉(放到.env))
const CWB_FORECAST_URL =
  'https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-C0032-001';

//從.env裡取出API KEY (檢查.env黨裡有沒有東西，沒有就是null)
export async function fetchTaipeiWxSnapshot() {
  const key = process.env.EXPO_PUBLIC_CWB_API_KEY;
  if (!key) {
    console.warn('[cwb] EXPO_PUBLIC_CWB_API_KEY is missing');
    return null;
  }

  //把字串合併，變成完整的API (因為API KEY是私密的所以要丟進.env，並且在上傳github之前ignore)
  const url = `${CWB_FORECAST_URL}?Authorization=${encodeURIComponent(key)}&locationName=${encodeURIComponent('臺北市')}`;

  try {
    //發送https請求，axios是非同步，等待取得資料
    const { data: json } = await axios.get(url);
    //取得台北市的資料，不存在的話就回傳undefined?
    const loc = json?.records?.location?.[0];
    //取得台北市的資料的陣列
    const elements = loc?.weatherElement;
    if (!Array.isArray(elements)) return null;  //如果不是陣列的話就...

    //天氣狀況?
    const wx = elements.find((el) => el?.elementName === 'Wx');
    //溫度?
    const minT = elements.find((el) => el?.elementName === 'MinT');
    const wxSlot = wx?.time?.[0];
    const minTSlot = minT?.time?.[0];
    if (!wxSlot || !minTSlot) return null;

    //天氣狀況和溫度???
    const condition = wxSlot.parameter?.parameterName;
    const value = minTSlot.parameter?.parameterName;

    return {
      condition,
      value,
    };
  } catch (e) {   //如果錯誤的話?
    if (axios.isAxiosError(e) && e.response) {
      console.warn(
        '[cwb] HTTP',
        e.response.status,
        e.response.statusText ?? ''
      );
    } else {
      console.warn('[cwb] fetch failed', e);
    }
    return null;
  }
}
