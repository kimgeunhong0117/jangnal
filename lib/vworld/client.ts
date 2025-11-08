import axios from 'axios';
import { parseOpeningRule, OpeningRule } from '../opening-rules';

const VWORLD_API_KEY = process.env.VWORLD_API_KEY!;
const VWORLD_BASE_URL = 'https://api.vworld.kr/req/data';

export interface VWorldMarket {
  pnu?: string;
  sig_cd?: string;
  sig_kor_nm?: string;
  emd_cd?: string;
  emd_kor_nm?: string;
  tm_x?: string;
  tm_y?: string;
  lon?: string;
  lat?: string;
  st_nm?: string;
  new_addr?: string;
  opn_per?: string;
  tel_no?: string;
  mang_inst_nm?: string;
}

export interface MarketData {
  name: string;
  address: string;
  sido: string;
  sigungu: string;
  latitude: number;
  longitude: number;
  phone?: string;
  openingRule: OpeningRule;
  openingRuleType: string;
  vworldId: string;
}

export async function fetchMarketsFromVWorld(
  sidoName?: string,
  page: number = 1,
  numOfRows: number = 100
): Promise<VWorldMarket[]> {
  try {
    const params: Record<string, any> = {
      service: 'data',
      request: 'GetFeature',
      data: 'LT_P_TRADSIJANG',
      key: VWORLD_API_KEY,
      domain: 'localhost',
      page: page.toString(),
      size: numOfRows.toString(),
      geometry: 'true',
      attribute: 'true',
      crs: 'EPSG:4326',
      format: 'json',
    };

    if (sidoName) {
      params.attrFilter = `sig_kor_nm:like:${sidoName}`;
    }

    const response = await axios.get(VWORLD_BASE_URL, { params });

    if (
      response.data &&
      response.data.response &&
      response.data.response.status === 'OK'
    ) {
      const features = response.data.response.result?.featureCollection?.features || [];
      return features.map((f: any) => f.properties || {});
    }

    return [];
  } catch (error) {
    console.error('VWorld API Error:', error);
    return [];
  }
}

export function transformVWorldMarket(vworldMarket: VWorldMarket): MarketData | null {
  try {
    const name = vworldMarket.st_nm || vworldMarket.mang_inst_nm || '이름 없는 시장';
    const address = vworldMarket.new_addr || '주소 정보 없음';
    const sido = vworldMarket.sig_kor_nm?.split(' ')[0] || '정보 없음';
    const sigungu = vworldMarket.emd_kor_nm || vworldMarket.sig_kor_nm || '정보 없음';

    const latitude = parseFloat(vworldMarket.lat || '0');
    const longitude = parseFloat(vworldMarket.lon || '0');

    if (!latitude || !longitude) {
      return null;
    }

    const openingRule = parseOpeningRule(vworldMarket.opn_per);

    return {
      name,
      address,
      sido,
      sigungu,
      latitude,
      longitude,
      phone: vworldMarket.tel_no || undefined,
      openingRule,
      openingRuleType: openingRule.type,
      vworldId: vworldMarket.pnu || `${latitude}_${longitude}`,
    };
  } catch (error) {
    console.error('Transform error:', error);
    return null;
  }
}
