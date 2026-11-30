// =========================================================================
// Roche Capital Group - Permanent Capital Ledger (USD, Append-Only)
// =========================================================================

// 1. Assets Catalog (Ticker, Name, Country, Sector, Asset Class)
const ASSETS_CATALOG = `
NVDA, NVIDIA (NVDA), United States, Semiconductors, Equities
MSFT, Microsoft (MSFT), United States, Software, Equities
GOOGL, Alphabet (GOOGL), United States, Internet, Equities
TSM, TSMC (TSM), Taiwan, Foundry, Equities
6861.T, Keyence (6861.T), Japan, Automation, Equities
ASML, ASML Holding (ASML), Netherlands, Lithography, Equities
`;

// 2. Chronological Transactions Log (YYYYMMDD, Type, Ticker, Amount USD, Shares, Note)
const TRANSACTIONS_LOG = `
20260601, Deposit, CASH, 100000, , Initial permanent capital funding
20260602, Buy, NVDA, 25000, 180, Initial position in NVIDIA
20260603, Buy, MSFT, 25000, 58, Initial position in Microsoft
20260604, Buy, GOOGL, 20000, 110, Initial position in Alphabet
20260605, Buy, TSM, 15000, 95, Initial position in TSMC
20260606, Buy, 6861.T, 15000, 34, Initial position in Keyence
20270115, Deposit, CASH, 50000, , 2027 annual capital deployment
20270120, Buy, ASML, 30000, 32, Initial position in ASML
20270122, Buy, NVDA, 20000, 125, Added to NVIDIA
20280115, Deposit, CASH, 50000, , 2028 annual capital deployment
20280118, Buy, MSFT, 25000, 50, Added to Microsoft
20280120, Buy, TSM, 25000, 130, Added to TSMC
20290115, Deposit, CASH, 50000, , 2029 annual capital deployment
20290122, Buy, GOOGL, 30000, 145, Added to Alphabet during pullback
20290125, Buy, 6861.T, 20000, 42, Added to Keyence
20300115, Deposit, CASH, 50000, , 2030 annual capital deployment
20300310, Buy, ASML, 25000, 26, Opportunistic add to ASML
20300312, Buy, NVDA, 25000, 140, Opportunistic add to NVIDIA
20310115, Deposit, CASH, 75000, , 2031 annual capital deployment
20310120, Buy, MSFT, 40000, 68, Added to Microsoft
20310122, Buy, TSM, 35000, 150, Added to TSMC
20320115, Deposit, CASH, 75000, , 2032 annual capital deployment
20320119, Buy, GOOGL, 40000, 160, Added to Alphabet
20320121, Buy, ASML, 35000, 28, Added to ASML
20330115, Deposit, CASH, 75000, , 2033 annual capital deployment
20330118, Buy, NVDA, 45000, 150, Added to NVIDIA
20330120, Buy, 6861.T, 30000, 50, Added to Keyence
20340115, Deposit, CASH, 75000, , 2034 annual capital deployment
20340120, Buy, MSFT, 45000, 60, Added to Microsoft
20340124, Buy, TSM, 30000, 105, Added to TSMC
20350115, Deposit, CASH, 75000, , 2035 annual capital deployment
20350118, Buy, ASML, 45000, 29, Added to ASML
20350122, Buy, GOOGL, 30000, 95, Added to Alphabet
20360115, Deposit, CASH, 75000, , 2036 annual capital deployment
20360119, Buy, NVDA, 45000, 110, Added to NVIDIA
20360121, Buy, 6861.T, 30000, 42, Added to Keyence
20370115, Deposit, CASH, 75000, , 2037 annual capital deployment
20370410, Buy, TSM, 45000, 135, Added to TSMC during market correction
20370412, Buy, MSFT, 30000, 38, Added to Microsoft
20380115, Deposit, CASH, 75000, , 2038 annual capital deployment
20380120, Buy, GOOGL, 45000, 130, Added to Alphabet
20380122, Buy, ASML, 30000, 18, Added to ASML
20390115, Deposit, CASH, 75000, , 2039 annual capital deployment
20390118, Buy, NVDA, 45000, 85, Added to NVIDIA
20390120, Buy, 6861.T, 30000, 35, Added to Keyence
20400115, Deposit, CASH, 75000, , 2040 annual capital deployment
20400119, Buy, MSFT, 45000, 44, Added to Microsoft
20400122, Buy, TSM, 30000, 72, Added to TSMC
20410115, Deposit, CASH, 100000, , 2041 annual capital deployment
20410120, Buy, ASML, 55000, 24, Added to ASML
20410122, Buy, GOOGL, 45000, 92, Added to Alphabet
20420115, Deposit, CASH, 100000, , 2042 annual capital deployment
20420118, Buy, NVDA, 60000, 82, Added to NVIDIA
20420120, Buy, 6861.T, 40000, 36, Added to Keyence
20430115, Deposit, CASH, 100000, , 2043 annual capital deployment
20430512, Buy, MSFT, 60000, 52, Added to Microsoft during drawdown
20430514, Buy, TSM, 40000, 84, Added to TSMC during drawdown
20440115, Deposit, CASH, 100000, , 2044 annual capital deployment
20440119, Buy, GOOGL, 55000, 100, Added to Alphabet
20440122, Buy, ASML, 45000, 18, Added to ASML
20450115, Deposit, CASH, 100000, , 2045 annual capital deployment
20450118, Buy, NVDA, 60000, 62, Added to NVIDIA
20450120, Buy, 6861.T, 40000, 28, Added to Keyence
20460115, Deposit, CASH, 100000, , 2046 annual capital deployment
20460119, Buy, MSFT, 60000, 38, Added to Microsoft
20460122, Buy, TSM, 40000, 60, Added to TSMC
20470115, Deposit, CASH, 100000, , 2047 annual capital deployment
20470118, Buy, ASML, 55000, 16, Added to ASML
20470121, Buy, GOOGL, 45000, 58, Added to Alphabet
20480115, Deposit, CASH, 100000, , 2048 annual capital deployment
20480119, Buy, NVDA, 60000, 46, Added to NVIDIA
20480122, Buy, 6861.T, 40000, 22, Added to Keyence
20490115, Deposit, CASH, 100000, , 2049 annual capital deployment
20490118, Buy, MSFT, 60000, 30, Added to Microsoft
20490120, Buy, TSM, 40000, 48, Added to TSMC
20500115, Deposit, CASH, 100000, , 2050 annual capital deployment
20500118, Buy, ASML, 55000, 12, Added to ASML
20500120, Buy, GOOGL, 45000, 42, Added to Alphabet
`;
