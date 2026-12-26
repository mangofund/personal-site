// 金价：每日金价、美债、防御股、加密（2026-11-07 起）
// 数据来源：~/workspace/goals/daily-gold-price-benchmark/hidden_files/gold-series-extract.json
// 由每日金价两报（早报 + 收盘）抽取，每天一个点、优先取收盘值；11 月 11 日无数据，留空。
// 口径（2026-12-04 统一）：国内金价与黄金9999一律取金价68 16:00 收盘采样（归档表“收”列）；涨跌幅一律按前一交易日 16:00 收盘价自算。
// 收盘报 15:45 运行时 16:00 收盘尚未发布，当天点暂用 13:00 采样价，次日早报取到 16:00 收盘价后修正；周末/节假日点沿用上个交易日 16:00 收盘价。
// 国际金价为盘中采样价（24 小时交易，无 16:00 收盘概念），涨跌为较前一交易日同口径采样价，不参与上述统一。
// 例外：11-15 黄金9999 837.55 沿用 11-15 早报的上金所官方收盘口径修正（金价68 16:00 采样为 841.40），其涨跌 -1.62% 为官方口径，未按本系列自算。
// sentiment 自 2026-12-01 起新增，12 月 2 日起有数据；此前全为 null。
// 本文件只作静态数据，不联网。

export type GoldSlot = 'morning' | 'close'

export interface GoldYield {
  pct: number
  bp: number
}

export interface GoldPriceChange {
  price: number
  chgPct?: number
}

export interface GoldCrypto {
  price: number
  chg24Pct: number
}

export interface GoldSentiment {
  fearGreed: { value: number; label: string }
  vix: { value: number; chgPct: number }
  sp500: { fwdPE: number; fwdEPS: number }
}

export interface GoldSeriesPoint {
  date: string
  slot: GoldSlot
  domestic: { price: number; chgPct: number }
  au9999: { price: number; chgPct: number }
  intl: GoldPriceChange
  yields: {
    m3: GoldYield
    y2: GoldYield
    y5: GoldYield
    y10: GoldYield
    y30: GoldYield
    spread2s10sBp: number
  }
  stocks: { brkb: GoldPriceChange; cost: GoldPriceChange }
  crypto: { btc: GoldCrypto; eth: GoldCrypto }
  sentiment: GoldSentiment | null
}

export const GOLD_SERIES_START = '2026-11-07'

// 28 个点：2026-11-07 → 2026-12-07，11 月 11 日缺失。
export const GOLD_SERIES: GoldSeriesPoint[] = [
  {
    "date": "2026-11-07",
    "slot": "close",
    "domestic": {
      "price": 868.56,
      "chgPct": -1.72
    },
    "au9999": {
      "price": 868.6,
      "chgPct": -2.24
    },
    "intl": {
      "price": 4071
    },
    "yields": {
      "m3": {
        "pct": 4.19,
        "bp": 2
      },
      "y2": {
        "pct": 4.51,
        "bp": 5
      },
      "y5": {
        "pct": 4.64,
        "bp": 5
      },
      "y10": {
        "pct": 4.86,
        "bp": 2
      },
      "y30": {
        "pct": 5.26,
        "bp": 1
      },
      "spread2s10sBp": 35
    },
    "stocks": {
      "brkb": {
        "price": 570.89,
        "chgPct": -0.25
      },
      "cost": {
        "price": 1053.56,
        "chgPct": -1.13
      }
    },
    "crypto": {
      "btc": {
        "price": 75966,
        "chg24Pct": 0.58
      },
      "eth": {
        "price": 2243,
        "chg24Pct": 0.9
      }
    },
    "sentiment": null
  },
  {
    "date": "2026-11-08",
    "slot": "close",
    "domestic": {
      "price": 868.56,
      "chgPct": -1.72
    },
    "au9999": {
      "price": 868.6,
      "chgPct": -2.24
    },
    "intl": {
      "price": 4071
    },
    "yields": {
      "m3": {
        "pct": 4.19,
        "bp": 2
      },
      "y2": {
        "pct": 4.51,
        "bp": 5
      },
      "y5": {
        "pct": 4.64,
        "bp": 5
      },
      "y10": {
        "pct": 4.86,
        "bp": 2
      },
      "y30": {
        "pct": 5.26,
        "bp": 1
      },
      "spread2s10sBp": 35
    },
    "stocks": {
      "brkb": {
        "price": 570.89,
        "chgPct": -0.25
      },
      "cost": {
        "price": 1053.56,
        "chgPct": -1.13
      }
    },
    "crypto": {
      "btc": {
        "price": 75883,
        "chg24Pct": -0.2
      },
      "eth": {
        "price": 2235,
        "chg24Pct": -0.2
      }
    },
    "sentiment": null
  },
  {
    "date": "2026-11-09",
    "slot": "morning",
    "domestic": {
      "price": 874.87,
      "chgPct": 0.73
    },
    "au9999": {
      "price": 881,
      "chgPct": 1.43
    },
    "intl": {
      "price": 4075,
      "chgPct": 0.11
    },
    "yields": {
      "m3": {
        "pct": 4.19,
        "bp": 2
      },
      "y2": {
        "pct": 4.51,
        "bp": 5
      },
      "y5": {
        "pct": 4.64,
        "bp": 5
      },
      "y10": {
        "pct": 4.86,
        "bp": 2
      },
      "y30": {
        "pct": 5.26,
        "bp": 1
      },
      "spread2s10sBp": 35
    },
    "stocks": {
      "brkb": {
        "price": 570.89,
        "chgPct": -0.25
      },
      "cost": {
        "price": 1053.56,
        "chgPct": -1.13
      }
    },
    "crypto": {
      "btc": {
        "price": 74975,
        "chg24Pct": -1.37
      },
      "eth": {
        "price": 2131,
        "chg24Pct": -5.11
      }
    },
    "sentiment": null
  },
  {
    "date": "2026-11-10",
    "slot": "morning",
    "domestic": {
      "price": 880,
      "chgPct": 0.59
    },
    "au9999": {
      "price": 883,
      "chgPct": 0.23
    },
    "intl": {
      "price": 4128.8,
      "chgPct": -0.28
    },
    "yields": {
      "m3": {
        "pct": 4.24,
        "bp": 5
      },
      "y2": {
        "pct": 4.56,
        "bp": 5
      },
      "y5": {
        "pct": 4.67,
        "bp": 3
      },
      "y10": {
        "pct": 4.88,
        "bp": 2
      },
      "y30": {
        "pct": 5.26,
        "bp": 0
      },
      "spread2s10sBp": 32
    },
    "stocks": {
      "brkb": {
        "price": 575.25,
        "chgPct": 0.76
      },
      "cost": {
        "price": 1066.18,
        "chgPct": 1.2
      }
    },
    "crypto": {
      "btc": {
        "price": 75100,
        "chg24Pct": -1.8
      },
      "eth": {
        "price": 2127.51,
        "chg24Pct": -5.4
      }
    },
    "sentiment": null
  },
  {
    "date": "2026-11-12",
    "slot": "close",
    "domestic": {
      "price": 850.03,
      "chgPct": -2.33
    },
    "au9999": {
      "price": 853.8,
      "chgPct": -1.7
    },
    "intl": {
      "price": 3965.34,
      "chgPct": -0.56
    },
    "yields": {
      "m3": {
        "pct": 4.3,
        "bp": 6
      },
      "y2": {
        "pct": 4.73,
        "bp": 17
      },
      "y5": {
        "pct": 4.81,
        "bp": 14
      },
      "y10": {
        "pct": 4.98,
        "bp": 10
      },
      "y30": {
        "pct": 5.35,
        "bp": 9
      },
      "spread2s10sBp": 25
    },
    "stocks": {
      "brkb": {
        "price": 588.24,
        "chgPct": 0.84
      },
      "cost": {
        "price": 1087.61,
        "chgPct": 2.01
      }
    },
    "crypto": {
      "btc": {
        "price": 73629,
        "chg24Pct": -0.2
      },
      "eth": {
        "price": 2052,
        "chg24Pct": -0.6
      }
    },
    "sentiment": null
  },
  {
    "date": "2026-11-13",
    "slot": "close",
    "domestic": {
      "price": 837.06,
      "chgPct": -1.53
    },
    "au9999": {
      "price": 841.4,
      "chgPct": -1.45
    },
    "intl": {
      "price": 3899.84,
      "chgPct": 0.59
    },
    "yields": {
      "m3": {
        "pct": 4.32,
        "bp": 2
      },
      "y2": {
        "pct": 4.86,
        "bp": 13
      },
      "y5": {
        "pct": 4.95,
        "bp": 14
      },
      "y10": {
        "pct": 5.1,
        "bp": 12
      },
      "y30": {
        "pct": 5.43,
        "bp": 8
      },
      "spread2s10sBp": 24
    },
    "stocks": {
      "brkb": {
        "price": 589.83,
        "chgPct": 0.27
      },
      "cost": {
        "price": 1092.21,
        "chgPct": 0.42
      }
    },
    "crypto": {
      "btc": {
        "price": 68627,
        "chg24Pct": -6.8
      },
      "eth": {
        "price": 1935,
        "chg24Pct": -5.7
      }
    },
    "sentiment": null
  },
  {
    "date": "2026-11-14",
    "slot": "close",
    "domestic": {
      "price": 837.06,
      "chgPct": -1.53
    },
    "au9999": {
      "price": 841.4,
      "chgPct": -1.45
    },
    "intl": {
      "price": 3884.69,
      "chgPct": -0.12
    },
    "yields": {
      "m3": {
        "pct": 4.32,
        "bp": 0
      },
      "y2": {
        "pct": 4.88,
        "bp": 2
      },
      "y5": {
        "pct": 4.98,
        "bp": 3
      },
      "y10": {
        "pct": 5.15,
        "bp": 5
      },
      "y30": {
        "pct": 5.47,
        "bp": 4
      },
      "spread2s10sBp": 27
    },
    "stocks": {
      "brkb": {
        "price": 592.94,
        "chgPct": 0.53
      },
      "cost": {
        "price": 1106.21,
        "chgPct": 1.28
      }
    },
    "crypto": {
      "btc": {
        "price": 67353,
        "chg24Pct": -2.1
      },
      "eth": {
        "price": 1905,
        "chg24Pct": -1.2
      }
    },
    "sentiment": null
  },
  {
    "date": "2026-11-15",
    "slot": "close",
    "domestic": {
      "price": 837.06,
      "chgPct": -1.53
    },
    "au9999": {
      "price": 837.55,
      "chgPct": -1.62
    },
    "intl": {
      "price": 3883.45,
      "chgPct": -0.03
    },
    "yields": {
      "m3": {
        "pct": 4.32,
        "bp": 0
      },
      "y2": {
        "pct": 4.88,
        "bp": 2
      },
      "y5": {
        "pct": 4.98,
        "bp": 3
      },
      "y10": {
        "pct": 5.15,
        "bp": 5
      },
      "y30": {
        "pct": 5.47,
        "bp": 4
      },
      "spread2s10sBp": 27
    },
    "stocks": {
      "brkb": {
        "price": 592.94,
        "chgPct": 0.53
      },
      "cost": {
        "price": 1106.21,
        "chgPct": 1.28
      }
    },
    "crypto": {
      "btc": {
        "price": 64401,
        "chg24Pct": -4.2
      },
      "eth": {
        "price": 1792,
        "chg24Pct": -5.8
      }
    },
    "sentiment": null
  },
  {
    "date": "2026-11-16",
    "slot": "close",
    "domestic": {
      "price": 827.65,
      "chgPct": -1.12
    },
    "au9999": {
      "price": 828.5,
      "chgPct": -1.53
    },
    "intl": {
      "price": 3856.31,
      "chgPct": -0.72
    },
    "yields": {
      "m3": {
        "pct": 4.32,
        "bp": 0
      },
      "y2": {
        "pct": 4.88,
        "bp": 2
      },
      "y5": {
        "pct": 4.98,
        "bp": 3
      },
      "y10": {
        "pct": 5.15,
        "bp": 5
      },
      "y30": {
        "pct": 5.47,
        "bp": 4
      },
      "spread2s10sBp": 27
    },
    "stocks": {
      "brkb": {
        "price": 592.94,
        "chgPct": 0.53
      },
      "cost": {
        "price": 1106.21,
        "chgPct": 1.28
      }
    },
    "crypto": {
      "btc": {
        "price": 65158,
        "chg24Pct": 1.3
      },
      "eth": {
        "price": 1830,
        "chg24Pct": 3.2
      }
    },
    "sentiment": null
  },
  {
    "date": "2026-11-17",
    "slot": "close",
    "domestic": {
      "price": 830.65,
      "chgPct": 0.36
    },
    "au9999": {
      "price": 832.4,
      "chgPct": 0.47
    },
    "intl": {
      "price": 3870.95,
      "chgPct": 0.39
    },
    "yields": {
      "m3": {
        "pct": 4.34,
        "bp": 2
      },
      "y2": {
        "pct": 4.83,
        "bp": -5
      },
      "y5": {
        "pct": 4.93,
        "bp": -5
      },
      "y10": {
        "pct": 5.12,
        "bp": -3
      },
      "y30": {
        "pct": 5.46,
        "bp": -1
      },
      "spread2s10sBp": 29
    },
    "stocks": {
      "brkb": {
        "price": 592.85,
        "chgPct": -0.02
      },
      "cost": {
        "price": 1113.74,
        "chgPct": 0.68
      }
    },
    "crypto": {
      "btc": {
        "price": 64845,
        "chg24Pct": 0.29
      },
      "eth": {
        "price": 1835,
        "chg24Pct": 1.1
      }
    },
    "sentiment": null
  },
  {
    "date": "2026-11-18",
    "slot": "close",
    "domestic": {
      "price": 810.23,
      "chgPct": -2.46
    },
    "au9999": {
      "price": 810.8,
      "chgPct": -2.59
    },
    "intl": {
      "price": 3765.67,
      "chgPct": -2.17
    },
    "yields": {
      "m3": {
        "pct": 4.33,
        "bp": -1
      },
      "y2": {
        "pct": 4.8,
        "bp": -3
      },
      "y5": {
        "pct": 4.9,
        "bp": -3
      },
      "y10": {
        "pct": 5.1,
        "bp": -2
      },
      "y30": {
        "pct": 5.46,
        "bp": 0
      },
      "spread2s10sBp": 30
    },
    "stocks": {
      "brkb": {
        "price": 586.76,
        "chgPct": -1.03
      },
      "cost": {
        "price": 1110.08,
        "chgPct": -0.33
      }
    },
    "crypto": {
      "btc": {
        "price": 64850,
        "chg24Pct": -0.22
      },
      "eth": {
        "price": 1816,
        "chg24Pct": -1.28
      }
    },
    "sentiment": null
  },
  {
    "date": "2026-11-19",
    "slot": "close",
    "domestic": {
      "price": 802.55,
      "chgPct": -0.95
    },
    "au9999": {
      "price": 800.5,
      "chgPct": -1.27
    },
    "intl": {
      "price": 3737.06,
      "chgPct": 0.31
    },
    "yields": {
      "m3": {
        "pct": 4.34,
        "bp": 1
      },
      "y2": {
        "pct": 4.8,
        "bp": 0
      },
      "y5": {
        "pct": 4.89,
        "bp": -1
      },
      "y10": {
        "pct": 5.07,
        "bp": -3
      },
      "y30": {
        "pct": 5.41,
        "bp": -5
      },
      "spread2s10sBp": 27
    },
    "stocks": {
      "brkb": {
        "price": 574.62,
        "chgPct": -2.07
      },
      "cost": {
        "price": 1096.62,
        "chgPct": -1.21
      }
    },
    "crypto": {
      "btc": {
        "price": 63538,
        "chg24Pct": -1.75
      },
      "eth": {
        "price": 1802,
        "chg24Pct": -0.61
      }
    },
    "sentiment": null
  },
  {
    "date": "2026-11-20",
    "slot": "close",
    "domestic": {
      "price": 769.39,
      "chgPct": -4.13
    },
    "au9999": {
      "price": 764.5,
      "chgPct": -4.5
    },
    "intl": {
      "price": 3569.3,
      "chgPct": -1.53
    },
    "yields": {
      "m3": {
        "pct": 4.34,
        "bp": 0
      },
      "y2": {
        "pct": 4.76,
        "bp": -4
      },
      "y5": {
        "pct": 4.86,
        "bp": -3
      },
      "y10": {
        "pct": 5.04,
        "bp": -3
      },
      "y30": {
        "pct": 5.4,
        "bp": -1
      },
      "spread2s10sBp": 28
    },
    "stocks": {
      "brkb": {
        "price": 572.04,
        "chgPct": -0.45
      },
      "cost": {
        "price": 1093.83,
        "chgPct": -0.25
      }
    },
    "crypto": {
      "btc": {
        "price": 61647,
        "chg24Pct": -2.96
      },
      "eth": {
        "price": 1742,
        "chg24Pct": -3.39
      }
    },
    "sentiment": null
  },
  {
    "date": "2026-11-21",
    "slot": "close",
    "domestic": {
      "price": 769.39,
      "chgPct": -4.13
    },
    "au9999": {
      "price": 764.5,
      "chgPct": -4.5
    },
    "intl": {
      "price": 3539.64,
      "chgPct": -2.34
    },
    "yields": {
      "m3": {
        "pct": 4.32,
        "bp": -2
      },
      "y2": {
        "pct": 4.63,
        "bp": -13
      },
      "y5": {
        "pct": 4.71,
        "bp": -15
      },
      "y10": {
        "pct": 4.92,
        "bp": -12
      },
      "y30": {
        "pct": 5.31,
        "bp": -9
      },
      "spread2s10sBp": 29
    },
    "stocks": {
      "brkb": {
        "price": 570,
        "chgPct": -0.36
      },
      "cost": {
        "price": 1102.15,
        "chgPct": 0.76
      }
    },
    "crypto": {
      "btc": {
        "price": 55838,
        "chg24Pct": -9.53
      },
      "eth": {
        "price": 1562,
        "chg24Pct": -10.07
      }
    },
    "sentiment": null
  },
  {
    "date": "2026-11-22",
    "slot": "close",
    "domestic": {
      "price": 769.39,
      "chgPct": -4.13
    },
    "au9999": {
      "price": 764.5,
      "chgPct": -4.5
    },
    "intl": {
      "price": 3539.64,
      "chgPct": -2.34
    },
    "yields": {
      "m3": {
        "pct": 4.32,
        "bp": -2
      },
      "y2": {
        "pct": 4.63,
        "bp": -13
      },
      "y5": {
        "pct": 4.71,
        "bp": -15
      },
      "y10": {
        "pct": 4.92,
        "bp": -12
      },
      "y30": {
        "pct": 5.31,
        "bp": -9
      },
      "spread2s10sBp": 29
    },
    "stocks": {
      "brkb": {
        "price": 570,
        "chgPct": -0.36
      },
      "cost": {
        "price": 1102.15,
        "chgPct": 0.76
      }
    },
    "crypto": {
      "btc": {
        "price": 59156,
        "chg24Pct": 6.06
      },
      "eth": {
        "price": 1664,
        "chg24Pct": 6.58
      }
    },
    "sentiment": null
  },
  {
    "date": "2026-11-23",
    "slot": "close",
    "domestic": {
      "price": 777.95,
      "chgPct": 1.11
    },
    "au9999": {
      "price": 781.4,
      "chgPct": 2.2
    },
    "intl": {
      "price": 3619.5,
      "chgPct": 2.31
    },
    "yields": {
      "m3": {
        "pct": 4.32,
        "bp": -2
      },
      "y2": {
        "pct": 4.63,
        "bp": -13
      },
      "y5": {
        "pct": 4.71,
        "bp": -15
      },
      "y10": {
        "pct": 4.92,
        "bp": -12
      },
      "y30": {
        "pct": 5.31,
        "bp": -9
      },
      "spread2s10sBp": 29
    },
    "stocks": {
      "brkb": {
        "price": 570,
        "chgPct": -0.36
      },
      "cost": {
        "price": 1102.15,
        "chgPct": 0.76
      }
    },
    "crypto": {
      "btc": {
        "price": 61361,
        "chg24Pct": 3.94
      },
      "eth": {
        "price": 1720,
        "chg24Pct": 3.63
      }
    },
    "sentiment": null
  },
  {
    "date": "2026-11-24",
    "slot": "close",
    "domestic": {
      "price": 777.14,
      "chgPct": -0.1
    },
    "au9999": {
      "price": 777.0,
      "chgPct": -0.56
    },
    "intl": {
      "price": 3622.15,
      "chgPct": 0.07
    },
    "yields": {
      "m3": {
        "pct": 4.37,
        "bp": 5
      },
      "y2": {
        "pct": 4.63,
        "bp": 0
      },
      "y5": {
        "pct": 4.74,
        "bp": 3
      },
      "y10": {
        "pct": 4.92,
        "bp": 0
      },
      "y30": {
        "pct": 5.29,
        "bp": -2
      },
      "spread2s10sBp": 29
    },
    "stocks": {
      "brkb": {
        "price": 572.36,
        "chgPct": 0.41
      },
      "cost": {
        "price": 1097.91,
        "chgPct": -0.38
      }
    },
    "crypto": {
      "btc": {
        "price": 60430,
        "chg24Pct": -1.68
      },
      "eth": {
        "price": 1698,
        "chg24Pct": -1.41
      }
    },
    "sentiment": null
  },
  {
    "date": "2026-11-25",
    "slot": "close",
    "domestic": {
      "price": 757.24,
      "chgPct": -2.56
    },
    "au9999": {
      "price": 764.0,
      "chgPct": -1.67
    },
    "intl": {
      "price": 3524.55,
      "chgPct": -2.69
    },
    "yields": {
      "m3": {
        "pct": 4.36,
        "bp": -1
      },
      "y2": {
        "pct": 4.63,
        "bp": 0
      },
      "y5": {
        "pct": 4.69,
        "bp": -5
      },
      "y10": {
        "pct": 4.91,
        "bp": -1
      },
      "y30": {
        "pct": 5.3,
        "bp": 1
      },
      "spread2s10sBp": 28
    },
    "stocks": {
      "brkb": {
        "price": 577.21,
        "chgPct": 0.85
      },
      "cost": {
        "price": 1091.71,
        "chgPct": -0.56
      }
    },
    "crypto": {
      "btc": {
        "price": 59149,
        "chg24Pct": -2.3
      },
      "eth": {
        "price": 1659,
        "chg24Pct": -2.7
      }
    },
    "sentiment": null
  },
  {
    "date": "2026-11-26",
    "slot": "close",
    "domestic": {
      "price": 764.24,
      "chgPct": 0.92
    },
    "au9999": {
      "price": 766.5,
      "chgPct": 0.33
    },
    "intl": {
      "price": 3565.14,
      "chgPct": 1.15
    },
    "yields": {
      "m3": {
        "pct": 4.34,
        "bp": -2
      },
      "y2": {
        "pct": 4.61,
        "bp": -2
      },
      "y5": {
        "pct": 4.65,
        "bp": -4
      },
      "y10": {
        "pct": 4.85,
        "bp": -6
      },
      "y30": {
        "pct": 5.24,
        "bp": -6
      },
      "spread2s10sBp": 24
    },
    "stocks": {
      "brkb": {
        "price": 579.32,
        "chgPct": 0.37
      },
      "cost": {
        "price": 1086.81,
        "chgPct": -0.45
      }
    },
    "crypto": {
      "btc": {
        "price": 60935,
        "chg24Pct": 3.3
      },
      "eth": {
        "price": 1702,
        "chg24Pct": 2.9
      }
    },
    "sentiment": null
  },
  {
    "date": "2026-11-27",
    "slot": "close",
    "domestic": {
      "price": 782.34,
      "chgPct": 2.4
    },
    "au9999": {
      "price": 784.0,
      "chgPct": 2.3
    },
    "intl": {
      "price": 3660.29,
      "chgPct": 2.7
    },
    "yields": {
      "m3": {
        "pct": 4.34,
        "bp": -2
      },
      "y2": {
        "pct": 4.61,
        "bp": -2
      },
      "y5": {
        "pct": 4.65,
        "bp": -4
      },
      "y10": {
        "pct": 4.85,
        "bp": -6
      },
      "y30": {
        "pct": 5.24,
        "bp": -6
      },
      "spread2s10sBp": 24
    },
    "stocks": {
      "brkb": {
        "price": 579.32,
        "chgPct": 0.37
      },
      "cost": {
        "price": 1086.81,
        "chgPct": -0.45
      }
    },
    "crypto": {
      "btc": {
        "price": 61580,
        "chg24Pct": 1.6
      },
      "eth": {
        "price": 1734,
        "chg24Pct": 2.7
      }
    },
    "sentiment": null
  },
  {
    "date": "2026-11-28",
    "slot": "close",
    "domestic": {
      "price": 782.34,
      "chgPct": 2.4
    },
    "au9999": {
      "price": 784.0,
      "chgPct": 2.4
    },
    "intl": {
      "price": 3654.03,
      "chgPct": 2.4
    },
    "yields": {
      "m3": {
        "pct": 4.35,
        "bp": 1
      },
      "y2": {
        "pct": 4.69,
        "bp": 8
      },
      "y5": {
        "pct": 4.74,
        "bp": 9
      },
      "y10": {
        "pct": 4.94,
        "bp": 9
      },
      "y30": {
        "pct": 5.33,
        "bp": 9
      },
      "spread2s10sBp": 25
    },
    "stocks": {
      "brkb": {
        "price": 580.79,
        "chgPct": 0.25
      },
      "cost": {
        "price": 1097.81,
        "chgPct": 1.01
      }
    },
    "crypto": {
      "btc": {
        "price": 59835,
        "chg24Pct": -2.9
      },
      "eth": {
        "price": 1659,
        "chg24Pct": -4.2
      }
    },
    "sentiment": null
  },
  {
    "date": "2026-11-29",
    "slot": "close",
    "domestic": {
      "price": 782.34,
      "chgPct": 2.4
    },
    "au9999": {
      "price": 784.0,
      "chgPct": 2.4
    },
    "intl": {
      "price": 3653.65,
      "chgPct": 2.4
    },
    "yields": {
      "m3": {
        "pct": 4.35,
        "bp": 1
      },
      "y2": {
        "pct": 4.69,
        "bp": 8
      },
      "y5": {
        "pct": 4.74,
        "bp": 9
      },
      "y10": {
        "pct": 4.94,
        "bp": 9
      },
      "y30": {
        "pct": 5.33,
        "bp": 9
      },
      "spread2s10sBp": 25
    },
    "stocks": {
      "brkb": {
        "price": 580.79,
        "chgPct": 0.25
      },
      "cost": {
        "price": 1097.81,
        "chgPct": 1.01
      }
    },
    "crypto": {
      "btc": {
        "price": 59530,
        "chg24Pct": -0.4
      },
      "eth": {
        "price": 1648,
        "chg24Pct": -0.4
      }
    },
    "sentiment": null
  },
  {
    "date": "2026-11-30",
    "slot": "close",
    "domestic": {
      "price": 782.13,
      "chgPct": 0
    },
    "au9999": {
      "price": 784.93,
      "chgPct": 0.1
    },
    "intl": {
      "price": 3657.71,
      "chgPct": 0.1
    },
    "yields": {
      "m3": {
        "pct": 4.35,
        "bp": 1
      },
      "y2": {
        "pct": 4.69,
        "bp": 8
      },
      "y5": {
        "pct": 4.74,
        "bp": 9
      },
      "y10": {
        "pct": 4.94,
        "bp": 9
      },
      "y30": {
        "pct": 5.33,
        "bp": 9
      },
      "spread2s10sBp": 25
    },
    "stocks": {
      "brkb": {
        "price": 580.79,
        "chgPct": 0.25
      },
      "cost": {
        "price": 1097.81,
        "chgPct": 1.01
      }
    },
    "crypto": {
      "btc": {
        "price": 60053,
        "chg24Pct": 0.8
      },
      "eth": {
        "price": 1673,
        "chg24Pct": 1.3
      }
    },
    "sentiment": null
  },
  {
    "date": "2026-12-01",
    "slot": "close",
    "domestic": {
      "price": 780.81,
      "chgPct": -0.2
    },
    "au9999": {
      "price": 780.0,
      "chgPct": -0.6
    },
    "intl": {
      "price": 3645.15,
      "chgPct": -0.2
    },
    "yields": {
      "m3": {
        "pct": 4.32,
        "bp": -3
      },
      "y2": {
        "pct": 4.74,
        "bp": 5
      },
      "y5": {
        "pct": 4.76,
        "bp": 2
      },
      "y10": {
        "pct": 4.93,
        "bp": -1
      },
      "y30": {
        "pct": 5.31,
        "bp": -2
      },
      "spread2s10sBp": 19
    },
    "stocks": {
      "brkb": {
        "price": 574.12,
        "chgPct": -1.1
      },
      "cost": {
        "price": 1079.73,
        "chgPct": -1.6
      }
    },
    "crypto": {
      "btc": {
        "price": 60485,
        "chg24Pct": 0.9
      },
      "eth": {
        "price": 1699,
        "chg24Pct": 1.6
      }
    },
    "sentiment": null
  },
  {
    "date": "2026-12-02",
    "slot": "close",
    "domestic": {
      "price": 773.86,
      "chgPct": -0.9
    },
    "au9999": {
      "price": 773.5,
      "chgPct": -0.8
    },
    "intl": {
      "price": 3608.54,
      "chgPct": 0.1
    },
    "yields": {
      "m3": {
        "pct": 4.21,
        "bp": 6
      },
      "y2": {
        "pct": 4.84,
        "bp": 10
      },
      "y5": {
        "pct": 4.89,
        "bp": 13
      },
      "y10": {
        "pct": 5.06,
        "bp": 13
      },
      "y30": {
        "pct": 5.41,
        "bp": 10
      },
      "spread2s10sBp": 22
    },
    "stocks": {
      "brkb": {
        "price": 573.72,
        "chgPct": -0.1
      },
      "cost": {
        "price": 1077.06,
        "chgPct": -0.2
      }
    },
    "crypto": {
      "btc": {
        "price": 59840,
        "chg24Pct": -0.9
      },
      "eth": {
        "price": 1668,
        "chg24Pct": -1.6
      }
    },
    "sentiment": {
      "fearGreed": {
        "value": 35,
        "label": "恐惧"
      },
      "vix": {
        "value": 19.26,
        "chgPct": -12.3
      },
      "sp500": {
        "fwdPE": 17.1,
        "fwdEPS": 420
      }
    }
  },
  {
    "date": "2026-12-03",
    "slot": "close",
    "domestic": {
      "price": 783.66,
      "chgPct": 1.3
    },
    "au9999": {
      "price": 786,
      "chgPct": 1.6
    },
    "intl": {
      "price": 3668,
      "chgPct": 0.2
    },
    "yields": {
      "m3": {
        "pct": 4.33,
        "bp": 1
      },
      "y2": {
        "pct": 4.86,
        "bp": 2
      },
      "y5": {
        "pct": 4.91,
        "bp": 2
      },
      "y10": {
        "pct": 5.07,
        "bp": 1
      },
      "y30": {
        "pct": 5.42,
        "bp": 1
      },
      "spread2s10sBp": 21
    },
    "stocks": {
      "brkb": {
        "price": 575.96,
        "chgPct": 0.4
      },
      "cost": {
        "price": 1090.29,
        "chgPct": 1.2
      }
    },
    "crypto": {
      "btc": {
        "price": 56375,
        "chg24Pct": -5.9
      },
      "eth": {
        "price": 1580,
        "chg24Pct": -5.1
      }
    },
    "sentiment": {
      "fearGreed": {
        "value": 32,
        "label": "恐惧"
      },
      "vix": {
        "value": 18.38,
        "chgPct": -4.6
      },
      "sp500": {
        "fwdPE": 17.1,
        "fwdEPS": 420
      }
    }
  },
  {
    "date": "2026-12-04",
    "slot": "close",
    "domestic": {
      "price": 778.82,
      "chgPct": -0.6
    },
    "au9999": {
      "price": 789.0,
      "chgPct": 0.4
    },
    "intl": {
      "price": 3795,
      "chgPct": 0.0
    },
    "yields": {
      "m3": {
        "pct": 4.34,
        "bp": 0
      },
      "y2": {
        "pct": 4.79,
        "bp": -7
      },
      "y5": {
        "pct": 4.85,
        "bp": -7
      },
      "y10": {
        "pct": 5.01,
        "bp": -7
      },
      "y30": {
        "pct": 5.37,
        "bp": -5
      },
      "spread2s10sBp": 22
    },
    "stocks": {
      "brkb": {
        "price": 581.95,
        "chgPct": 1.3
      },
      "cost": {
        "price": 1105.04,
        "chgPct": 0.9
      }
    },
    "crypto": {
      "btc": {
        "price": 43568,
        "chg24Pct": -3.4
      },
      "eth": {
        "price": 1388,
        "chg24Pct": -1.1
      }
    },
    "sentiment": {
      "fearGreed": {
        "value": 40,
        "label": "恐惧"
      },
      "vix": {
        "value": 21.67,
        "chgPct": 17.4
      },
      "sp500": {
        "fwdPE": 17.3,
        "fwdEPS": 423
      }
    }
  },
  {
    "date": "2026-12-07",
    "slot": "close",
    "domestic": {
      "price": 806.24,
      "chgPct": 3.5
    },
    "au9999": {
      "price": 808.0,
      "chgPct": 2.4
    },
    "intl": {
      "price": 3771,
      "chgPct": -0.6
    },
    "yields": {
      "m3": {
        "pct": 4.34,
        "bp": 0
      },
      "y2": {
        "pct": 4.79,
        "bp": -7
      },
      "y5": {
        "pct": 4.85,
        "bp": -7
      },
      "y10": {
        "pct": 5.01,
        "bp": -7
      },
      "y30": {
        "pct": 5.37,
        "bp": -5
      },
      "spread2s10sBp": 22
    },
    "stocks": {
      "brkb": {
        "price": 581.95,
        "chgPct": 1.3
      },
      "cost": {
        "price": 1105.04,
        "chgPct": 0.9
      }
    },
    "crypto": {
      "btc": {
        "price": 48141,
        "chg24Pct": 9.7
      },
      "eth": {
        "price": 1491,
        "chg24Pct": 6.8
      }
    },
    "sentiment": {
      "fearGreed": {
        "value": 40,
        "label": "恐惧"
      },
      "vix": {
        "value": 21.67,
        "chgPct": 17.4
      },
      "sp500": {
        "fwdPE": 17.3,
        "fwdEPS": 423
      }
    }
  },
  {
    "date": "2026-12-08",
    "slot": "close",
    "domestic": {
      "price": 810.39,
      "chgPct": 0.5
    },
    "au9999": {
      "price": 810.2,
      "chgPct": 0.3
    },
    "intl": {
      "price": 3779,
      "chgPct": 0.6
    },
    "yields": {
      "m3": {
        "pct": 4.37,
        "bp": 3
      },
      "y2": {
        "pct": 4.79,
        "bp": 0
      },
      "y5": {
        "pct": 4.84,
        "bp": -1
      },
      "y10": {
        "pct": 5.01,
        "bp": 0
      },
      "y30": {
        "pct": 5.37,
        "bp": 0
      },
      "spread2s10sBp": 22
    },
    "stocks": {
      "brkb": {
        "price": 576.28,
        "chgPct": -1.0
      },
      "cost": {
        "price": 1096.73,
        "chgPct": -0.8
      }
    },
    "crypto": {
      "btc": {
        "price": 47346,
        "chg24Pct": -1.2
      },
      "eth": {
        "price": 1447,
        "chg24Pct": -3.0
      }
    },
    "sentiment": {
      "fearGreed": {
        "value": 32,
        "label": "恐惧"
      },
      "vix": {
        "value": 23.26,
        "chgPct": 7.3
      },
      "sp500": {
        "fwdPE": 17.1,
        "fwdEPS": 423
      }
    }
  },
  {
    "date": "2026-12-09",
    "slot": "close",
    "domestic": {
      "price": 808.24,
      "chgPct": -0.3
    },
    "au9999": {
      "price": 810.42,
      "chgPct": 0.0
    },
    "intl": {
      "price": 3764.1,
      "chgPct": -0.1
    },
    "yields": {
      "m3": {
        "pct": 4.37,
        "bp": 0
      },
      "y2": {
        "pct": 4.83,
        "bp": 4
      },
      "y5": {
        "pct": 4.85,
        "bp": 1
      },
      "y10": {
        "pct": 5.01,
        "bp": 0
      },
      "y30": {
        "pct": 5.38,
        "bp": 1
      },
      "spread2s10sBp": 18
    },
    "stocks": {
      "brkb": {
        "price": 577.37,
        "chgPct": 0.2
      },
      "cost": {
        "price": 1085.86,
        "chgPct": -1.0
      }
    },
    "crypto": {
      "btc": {
        "price": 47535,
        "chg24Pct": 0.1
      },
      "eth": {
        "price": 1418,
        "chg24Pct": -1.6
      }
    },
    "sentiment": {
      "fearGreed": {
        "value": 31,
        "label": "恐惧"
      },
      "vix": {
        "value": 21.83,
        "chgPct": -6.1
      },
      "sp500": {
        "fwdPE": 17.5,
        "fwdEPS": 423
      }
    }
  },
  {
    "date": "2026-12-10",
    "slot": "close",
    "domestic": {
      "price": 806.87,
      "chgPct": -0.2
    },
    "au9999": {
      "price": 811.99,
      "chgPct": 0.2
    },
    "intl": {
      "price": 3776,
      "chgPct": -1.5
    },
    "yields": {
      "m3": {
        "pct": 4.38,
        "bp": 1
      },
      "y2": {
        "pct": 4.78,
        "bp": -5
      },
      "y5": {
        "pct": 4.78,
        "bp": -7
      },
      "y10": {
        "pct": 4.92,
        "bp": -9
      },
      "y30": {
        "pct": 5.31,
        "bp": -7
      },
      "spread2s10sBp": 14
    },
    "stocks": {
      "brkb": {
        "price": 571.49,
        "chgPct": -1.0
      },
      "cost": {
        "price": 1081.25,
        "chgPct": -0.4
      }
    },
    "crypto": {
      "btc": {
        "price": 48839,
        "chg24Pct": 3.0
      },
      "eth": {
        "price": 1483,
        "chg24Pct": 4.4
      }
    },
    "sentiment": {
      "fearGreed": {
        "value": 29,
        "label": "恐惧"
      },
      "vix": {
        "value": 20.73,
        "chgPct": -5.0
      },
      "sp500": {
        "fwdPE": 17.5,
        "fwdEPS": 423
      }
    }
  },
  {
    "date": "2026-12-11",
    "slot": "close",
    "domestic": {
      "price": 794.87,
      "chgPct": -1.49
    },
    "au9999": {
      "price": 788.0,
      "chgPct": -2.84
    },
    "intl": {
      "price": 3731,
      "chgPct": 1.32
    },
    "yields": {
      "m3": {
        "pct": 4.37,
        "bp": 1
      },
      "y2": {
        "pct": 4.74,
        "bp": -4
      },
      "y5": {
        "pct": 4.73,
        "bp": -5
      },
      "y10": {
        "pct": 4.88,
        "bp": -5
      },
      "y30": {
        "pct": 5.26,
        "bp": -4
      },
      "spread2s10sBp": 14
    },
    "stocks": {
      "brkb": {
        "price": 560.72,
        "chgPct": -0.5
      },
      "cost": {
        "price": 1048.88,
        "chgPct": -1.64
      }
    },
    "crypto": {
      "btc": {
        "price": 48585,
        "chg24Pct": 2.13
      },
      "eth": {
        "price": 1493.53,
        "chg24Pct": 2.16
      }
    },
    "sentiment": {
      "fearGreed": {
        "value": 24,
        "label": "极度恐惧"
      },
      "vix": {
        "value": 23.25,
        "chgPct": -11.36
      },
      "sp500": {
        "fwdPE": 16.6,
        "fwdEPS": 424.5
      }
    }
  },
  {
    "date": "2026-12-14",
    "slot": "close",
    "domestic": {
      "price": 795.84,
      "chgPct": 0.1
    },
    "au9999": {
      "price": 797.51,
      "chgPct": 1.2
    },
    "intl": {
      "price": 3705,
      "chgPct": -0.7
    },
    "yields": {
      "m3": {
        "pct": 4.37,
        "bp": 1
      },
      "y2": {
        "pct": 4.74,
        "bp": -4
      },
      "y5": {
        "pct": 4.73,
        "bp": -5
      },
      "y10": {
        "pct": 4.88,
        "bp": -5
      },
      "y30": {
        "pct": 5.26,
        "bp": -4
      },
      "spread2s10sBp": 14
    },
    "stocks": {
      "brkb": {
        "price": 560.72,
        "chgPct": -0.5
      },
      "cost": {
        "price": 1048.88,
        "chgPct": -1.6
      }
    },
    "crypto": {
      "btc": {
        "price": 47505,
        "chg24Pct": -2.2
      },
      "eth": {
        "price": 1486,
        "chg24Pct": -0.5
      }
    },
    "sentiment": {
      "fearGreed": {
        "value": 24,
        "label": "极度恐惧"
      },
      "vix": {
        "value": 23.25,
        "chgPct": -11.4
      },
      "sp500": {
        "fwdPE": 16.6,
        "fwdEPS": 424
      }
    }
  },
  {
    "date": "2026-12-15",
    "slot": "close",
    "domestic": {
      "price": 798.49,
      "chgPct": 0.33
    },
    "au9999": {
      "price": 797.49,
      "chgPct": 0.0
    },
    "intl": {
      "price": 3703,
      "chgPct": 1.0
    },
    "yields": {
      "m3": {
        "pct": 4.39,
        "bp": 2
      },
      "y2": {
        "pct": 4.72,
        "bp": -2
      },
      "y5": {
        "pct": 4.7,
        "bp": -3
      },
      "y10": {
        "pct": 4.86,
        "bp": -2
      },
      "y30": {
        "pct": 5.24,
        "bp": -2
      },
      "spread2s10sBp": 14
    },
    "stocks": {
      "brkb": {
        "price": 561.38,
        "chgPct": 0.1
      },
      "cost": {
        "price": 1036.56,
        "chgPct": -1.2
      }
    },
    "crypto": {
      "btc": {
        "price": 44312,
        "chg24Pct": -6.7
      },
      "eth": {
        "price": 1370,
        "chg24Pct": -7.7
      }
    },
    "sentiment": {
      "fearGreed": {
        "value": 24,
        "label": "极度恐惧"
      },
      "vix": {
        "value": 24.61,
        "chgPct": 5.9
      },
      "sp500": {
        "fwdPE": 16.6,
        "fwdEPS": 424
      }
    }
  },
  {
    "date": "2026-12-16",
    "slot": "close",
    "domestic": {
      "price": 793.22,
      "chgPct": -0.66
    },
    "au9999": {
      "price": 797,
      "chgPct": -0.06
    },
    "intl": {
      "price": 3684.2,
      "chgPct": -0.5
    },
    "yields": {
      "m3": {
        "pct": 4.39,
        "bp": 0
      },
      "y2": {
        "pct": 4.67,
        "bp": -5
      },
      "y5": {
        "pct": 4.66,
        "bp": -4
      },
      "y10": {
        "pct": 4.84,
        "bp": -2
      },
      "y30": {
        "pct": 5.24,
        "bp": 0
      },
      "spread2s10sBp": 17
    },
    "stocks": {
      "brkb": {
        "price": 554.25,
        "chgPct": -1.27
      },
      "cost": {
        "price": 1011.81,
        "chgPct": -2.39
      }
    },
    "crypto": {
      "btc": {
        "price": 44783,
        "chg24Pct": -1.42
      },
      "eth": {
        "price": 1395.69,
        "chg24Pct": 0.67
      }
    },
    "sentiment": {
      "fearGreed": {
        "value": 22,
        "label": "极度恐惧"
      },
      "vix": {
        "value": 25.4,
        "chgPct": 3.21
      },
      "sp500": {
        "fwdPE": 16.6,
        "fwdEPS": 424
      }
    }
  },
  {
    "date": "2026-12-17",
    "slot": "close",
    "domestic": {
      "price": 794.97,
      "chgPct": 0.22
    },
    "au9999": {
      "price": 796.05,
      "chgPct": -0.12
    },
    "intl": {
      "price": 3683,
      "chgPct": 0.7
    },
    "yields": {
      "m3": {
        "pct": 4.39,
        "bp": 0
      },
      "y2": {
        "pct": 4.71,
        "bp": 4
      },
      "y5": {
        "pct": 4.73,
        "bp": 7
      },
      "y10": {
        "pct": 4.9,
        "bp": 6
      },
      "y30": {
        "pct": 5.3,
        "bp": 6
      },
      "spread2s10sBp": 19
    },
    "stocks": {
      "brkb": {
        "price": 558.17,
        "chgPct": 0.7
      },
      "cost": {
        "price": 1013.51,
        "chgPct": 0.2
      }
    },
    "crypto": {
      "btc": {
        "price": 45075,
        "chg24Pct": 1.6
      },
      "eth": {
        "price": 1405,
        "chg24Pct": 0.9
      }
    },
    "sentiment": {
      "fearGreed": {
        "value": 23,
        "label": "极度恐惧"
      },
      "vix": {
        "value": 23.77,
        "chgPct": -6.4
      },
      "sp500": {
        "fwdPE": 16.6,
        "fwdEPS": 424
      }
    }
  },
  {
    "date": "2026-12-18",
    "slot": "close",
    "domestic": {
      "price": 790.83,
      "chgPct": -0.52
    },
    "au9999": {
      "price": 792.5,
      "chgPct": -0.45
    },
    "intl": {
      "price": 3657.85,
      "chgPct": -1.0
    },
    "yields": {
      "m3": {
        "pct": 4.42,
        "bp": 2
      },
      "y2": {
        "pct": 4.81,
        "bp": 0
      },
      "y5": {
        "pct": 4.82,
        "bp": 0
      },
      "y10": {
        "pct": 4.98,
        "bp": -1
      },
      "y30": {
        "pct": 5.37,
        "bp": -1
      },
      "spread2s10sBp": 17
    },
    "stocks": {
      "brkb": {
        "price": 576.17,
        "chgPct": 1.69
      },
      "cost": {
        "price": 1041.02,
        "chgPct": 2.09
      }
    },
    "crypto": {
      "btc": {
        "price": 46467,
        "chg24Pct": -1.64
      },
      "eth": {
        "price": 1544,
        "chg24Pct": -1.24
      }
    },
    "sentiment": {
      "fearGreed": {
        "value": 40,
        "label": "恐惧"
      },
      "vix": {
        "value": 17.39,
        "chgPct": -14.67
      },
      "sp500": {
        "fwdPE": 16.9,
        "fwdEPS": 425.8
      }
    }
  },
  {
    "date": "2026-12-21",
    "slot": "close",
    "domestic": {
      "price": 787.44,
      "chgPct": -0.43
    },
    "au9999": {
      "price": 789.6,
      "chgPct": -0.37
    },
    "intl": {
      "price": 3667.05,
      "chgPct": 0.27
    },
    "yields": {
      "m3": {
        "pct": 4.42,
        "bp": 2
      },
      "y2": {
        "pct": 4.81,
        "bp": 0
      },
      "y5": {
        "pct": 4.82,
        "bp": 0
      },
      "y10": {
        "pct": 4.98,
        "bp": -1
      },
      "y30": {
        "pct": 5.37,
        "bp": -1
      },
      "spread2s10sBp": 17
    },
    "stocks": {
      "brkb": {
        "price": 576.17,
        "chgPct": 1.69
      },
      "cost": {
        "price": 1041.02,
        "chgPct": 2.09
      }
    },
    "crypto": {
      "btc": {
        "price": 46064,
        "chg24Pct": -0.84
      },
      "eth": {
        "price": 1522,
        "chg24Pct": -1.46
      }
    },
    "sentiment": {
      "fearGreed": {
        "value": 40,
        "label": "恐惧"
      },
      "vix": {
        "value": 17.39,
        "chgPct": -14.67
      },
      "sp500": {
        "fwdPE": 16.9,
        "fwdEPS": 425.8
      }
    }
  },
  {
    "date": "2026-12-22",
    "slot": "close",
    "domestic": {
      "price": 776.73,
      "chgPct": -1.36
    },
    "au9999": {
      "price": 778.49,
      "chgPct": -1.41
    },
    "intl": {
      "price": 3597.13,
      "chgPct": -0.61
    },
    "yields": {
      "m3": {
        "pct": 4.45,
        "bp": 3
      },
      "y2": {
        "pct": 4.86,
        "bp": 5
      },
      "y5": {
        "pct": 4.86,
        "bp": 4
      },
      "y10": {
        "pct": 5.02,
        "bp": 4
      },
      "y30": {
        "pct": 5.41,
        "bp": 4
      },
      "spread2s10sBp": 16
    },
    "stocks": {
      "brkb": {
        "price": 577.74,
        "chgPct": 0.27
      },
      "cost": {
        "price": 1030.56,
        "chgPct": -1.0
      }
    },
    "crypto": {
      "btc": {
        "price": 44958,
        "chg24Pct": -2.25
      },
      "eth": {
        "price": 1455,
        "chg24Pct": -4.44
      }
    },
    "sentiment": {
      "fearGreed": {
        "value": 40,
        "label": "恐惧"
      },
      "vix": {
        "value": 17.0,
        "chgPct": -2.24
      },
      "sp500": {
        "fwdPE": 16.9,
        "fwdEPS": 425.8
      }
    }
  },
  {
    "date": "2026-12-23",
    "slot": "close",
    "domestic": {
      "price": 778.83,
      "chgPct": 0.27
    },
    "au9999": {
      "price": 775.5,
      "chgPct": -0.38
    },
    "intl": {
      "price": 3583.82,
      "chgPct": -0.43
    },
    "yields": {
      "m3": {
        "pct": 4.45,
        "bp": 0
      },
      "y2": {
        "pct": 4.85,
        "bp": -1
      },
      "y5": {
        "pct": 4.86,
        "bp": 0
      },
      "y10": {
        "pct": 5.02,
        "bp": 0
      },
      "y30": {
        "pct": 5.41,
        "bp": 0
      },
      "spread2s10sBp": 17
    },
    "stocks": {
      "brkb": {
        "price": 584.17,
        "chgPct": 1.11
      },
      "cost": {
        "price": 1047.7,
        "chgPct": 1.66
      }
    },
    "crypto": {
      "btc": {
        "price": 47253,
        "chg24Pct": 5.13
      },
      "eth": {
        "price": 1524,
        "chg24Pct": 4.77
      }
    },
    "sentiment": {
      "fearGreed": {
        "value": 44,
        "label": "恐惧"
      },
      "vix": {
        "value": 17.35,
        "chgPct": 2.06
      },
      "sp500": {
        "fwdPE": 16.9,
        "fwdEPS": 425.8
      }
    }
  },
  {
    "date": "2026-12-24",
    "slot": "close",
    "domestic": {
      "price": 785.46,
      "chgPct": 0.85
    },
    "au9999": {
      "price": 785.51,
      "chgPct": 1.29
    },
    "intl": {
      "price": 3641.7,
      "chgPct": 0.43
    },
    "yields": {
      "m3": {
        "pct": 4.46,
        "bp": 1
      },
      "y2": {
        "pct": 4.86,
        "bp": 1
      },
      "y5": {
        "pct": 4.87,
        "bp": 1
      },
      "y10": {
        "pct": 5.03,
        "bp": 1
      },
      "y30": {
        "pct": 5.42,
        "bp": 1
      },
      "spread2s10sBp": 17
    },
    "stocks": {
      "brkb": {
        "price": 585.42,
        "chgPct": 0.21
      },
      "cost": {
        "price": 1046.57,
        "chgPct": -0.11
      }
    },
    "crypto": {
      "btc": {
        "price": 47777,
        "chg24Pct": 1.03
      },
      "eth": {
        "price": 1549,
        "chg24Pct": 1.65
      }
    },
    "sentiment": {
      "fearGreed": {
        "value": 49,
        "label": "中性"
      },
      "vix": {
        "value": 15.68,
        "chgPct": -9.63
      },
      "sp500": {
        "fwdPE": 16.9,
        "fwdEPS": 425.8
      }
    }
  },
  {
    "date": "2026-12-25",
    "slot": "close",
    "domestic": {
      "price": 780.85,
      "chgPct": -0.59
    },
    "au9999": {
      "price": 782.02,
      "chgPct": -0.45
    },
    "intl": {
      "price": 3636.76,
      "chgPct": 0.35
    },
    "yields": {
      "m3": {
        "pct": 4.46,
        "bp": 0
      },
      "y2": {
        "pct": 4.85,
        "bp": -1
      },
      "y5": {
        "pct": 4.86,
        "bp": -1
      },
      "y10": {
        "pct": 5.04,
        "bp": 1
      },
      "y30": {
        "pct": 5.43,
        "bp": 1
      },
      "spread2s10sBp": 19
    },
    "stocks": {
      "brkb": {
        "price": 587.84,
        "chgPct": 0.41
      },
      "cost": {
        "price": 1051.81,
        "chgPct": 0.5
      }
    },
    "crypto": {
      "btc": {
        "price": 48916,
        "chg24Pct": -1.7
      },
      "eth": {
        "price": 1558,
        "chg24Pct": -1.1
      }
    },
    "sentiment": {
      "fearGreed": {
        "value": 54,
        "label": "中性"
      },
      "vix": {
        "value": 14.82,
        "chgPct": -5.48
      },
      "sp500": {
        "fwdPE": 16.9,
        "fwdEPS": 425.83
      }
    }
  }
]
// 最新快照 = 最后一个点（2026-12-25 收盘），收盘 cron 追加新点后自动更新。
export const GOLD_LATEST: GoldSeriesPoint = GOLD_SERIES[GOLD_SERIES.length - 1]
