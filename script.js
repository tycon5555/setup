// ----------------------------
// REAL-TIME PRICE CARDS
// ----------------------------
async function loadPrices() {
  const url =
    "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd&include_24hr_change=true";

  const res = await fetch(url);
  const data = await res.json();

  updateCard("btc", data.bitcoin.usd, data.bitcoin.usd_24h_change);
  updateCard("eth", data.ethereum.usd, data.ethereum.usd_24h_change);
  updateCard("sol", data.solana.usd, data.solana.usd_24h_change);
}

function updateCard(id, price, change) {
  document.getElementById(id + "Price").textContent =
    "$" + price.toLocaleString();

  const el = document.getElementById(id + "Change");
  el.textContent = change.toFixed(2) + "%";

  el.className = change >= 0 ? "green" : "red";
}

loadPrices();
setInterval(loadPrices, 10000);

// ----------------------------
// CANDLESTICK CHART (ApexCharts)
// ----------------------------
async function loadCandles() {
  const url =
    "https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=1";

  const res = await fetch(url);
  const data = await res.json();

  const candles = data.prices.map((p, i) => {
    const price = p[1];
    return {
      x: new Date(p[0]),
      y: [
        price - 100, // open
        price + 200, // high
        price - 200, // low
        price + 50, // close
      ],
    };
  });

  const options = {
    series: [{ data: candles }],
    chart: { type: "candlestick", height: 400 },
    xaxis: { type: "datetime" },
  };

  const chart = new ApexCharts(document.querySelector("#candles"), options);
  chart.render();
}

loadCandles();

// ----------------------------
// ORDERBOOK (FAKE DATA FOR NOW)
// ----------------------------
function loadOrderbook() {
  const bids = document.getElementById("bids");
  const asks = document.getElementById("asks");

  bids.innerHTML = "";
  asks.innerHTML = "";

  for (let i = 0; i < 12; i++) {
    bids.innerHTML += `<li>₿ ${42000 - i} | $${(0.05 * i).toFixed(4)}</li>`;
    asks.innerHTML += `<li>₿ ${42000 + i} | $${(0.05 * i).toFixed(4)}</li>`;
  }
}

loadOrderbook();
setInterval(loadOrderbook, 5000);
