// Lịch trình theo index. left là số vé còn lại sau khi đã tính 3 đơn mẫu.
const QKA = (() => {
  const events = [
    {
      "id": "hien-dien",
      "name": "UPRIZE Concert: Hiện Diện",
      "time": "19:00 • 10.12.2026",
      "place": "Cung Điền kinh Mỹ Đình",
      "url": "chi-tiet-concert.html#hien-dien",
      "category": "Concert",
      "capacity": 3000,
      "tiers": [
        {
          "name": "SVIP",
          "price": 3500000,
          "left": 10,
          "zone": "Khu A – sát sân khấu"
        },
        {
          "name": "VIP",
          "price": 2500000,
          "left": 80,
          "zone": "Khu B"
        },
        {
          "name": "CAT 1",
          "price": 1800000,
          "left": 150,
          "zone": "Khán đài A"
        },
        {
          "name": "CAT 2",
          "price": 1200000,
          "left": 300,
          "zone": "Khán đài B"
        }
      ]
    },
    {
      "id": "kosmik",
      "name": "KOSMIK: SpaceSpeakers Live Concert Homecoming",
      "time": "18:00 • 12.12.2026",
      "place": "VEC Triển lãm Việt Nam",
      "url": "chi-tiet-concert.html#kosmik",
      "category": "Concert",
      "capacity": 2500,
      "tiers": [
        {
          "name": "SVIP",
          "price": 3000000,
          "left": 180
        },
        {
          "name": "VIP",
          "price": 2500000,
          "left": 400
        },
        {
          "name": "CAT 1",
          "price": 1200000,
          "left": 600
        }
      ]
    },
    {
      "id": "dong-chay-thanh-am",
      "name": "Liveshow 35 năm Dòng Chảy Thanh Âm",
      "time": "19:30 • 10.01.2026",
      "place": "Nhà hát Hòa Bình, TP.HCM",
      "url": "chi-tiet-concert.html#dong-chay-thanh-am",
      "category": "Liveshow",
      "capacity": 1200,
      "tiers": [
        {
          "name": "VIP",
          "price": 2000000,
          "left": 108
        },
        {
          "name": "Hạng A",
          "price": 1200000,
          "left": 200
        },
        {
          "name": "Hạng B",
          "price": 700000,
          "left": 400
        }
      ]
    },
    {
      "id": "so-what",
      "name": "UPRIZE 1st EP: 3000000 WHAT!!",
      "time": "19:00 • 10.12.2026",
      "place": "Cung Điền kinh Mỹ Đình, Hà Nội",
      "url": "chi-tiet-su-kien.html#so-what",
      "category": "Fan meeting",
      "capacity": 500,
      "tiers": [
        {
          "name": "Vé đồng hạng",
          "price": 790000,
          "left": 500
        }
      ]
    },
    {
      "id": "xuan-phat-tai",
      "name": "Gặp Nhau Cuối Năm: Xuân Phát Tài 17",
      "time": "19:00 • 12.12.2026",
      "place": "Trung tâm Hội nghị Quốc gia",
      "url": "chi-tiet-su-kien.html#xuan-phat-tai",
      "category": "Giải trí",
      "capacity": 1000,
      "tiers": [
        {
          "name": "Vé đồng hạng",
          "price": 800000,
          "left": 999
        }
      ]
    },
    {
      "id": "signature-douyin",
      "name": "Signature Douyin II - Makeup Workshop",
      "time": "15:00 • 12.12.2026",
      "place": "Capella Pavilion, TP.HCM",
      "url": "chi-tiet-su-kien.html#signature-douyin",
      "category": "Workshop",
      "capacity": 100,
      "tiers": [
        {
          "name": "Vé đồng hạng",
          "price": 1000000,
          "left": 22
        }
      ]
    },
    {
      "id": "bao-tang-pho",
      "name": "Bảo Tàng Phở - Bảo tàng ẩm thực đầu tiên tại Việt Nam",
      "time": "09:30 • 10.01.2026",
      "place": "Nhà hát Lớn, TP.HCM",
      "url": "chi-tiet-su-kien.html#bao-tang-pho",
      "category": "Triển lãm",
      "capacity": 400,
      "tiers": [
        {
          "name": "Vé đồng hạng",
          "price": 120000,
          "left": 300
        }
      ]
    }
  ];

  const key = "qka.demo.orders";
  const customer = "khachhang@email.com";
  const find = id => events.find(item => item.id === id);
  const money = amount => amount.toLocaleString("vi-VN") + " ₫";
  const summary = order => order.items.map(item => item.name + " × " + item.qty).join(", ");
  const save = orders => localStorage.setItem(key, JSON.stringify(orders));
  const signedIn = () => (sessionStorage.getItem("qka.customer") || localStorage.getItem("qka.customer")) === customer;

  function makeOrder(code, event, quantities, recipient, status) {
    const items = event.tiers.map((tier, i) => ({
      name: tier.name, price: tier.price, qty: quantities[i]
    })).filter(item => item.qty > 0);
    return {
      code, eventId: event.id, owner: customer, recipient, status, items,
      quantity: items.reduce((sum, item) => sum + item.qty, 0),
      total: items.reduce((sum, item) => sum + item.price * item.qty, 0)
    };
  }

  function orders() {
    const old = JSON.parse(localStorage.getItem(key) || "null");
    if (Array.isArray(old) && old.every(order => order.items)) return old;
    const recipient = { name: "Khách hàng", email: customer };
    const initial = [
      makeOrder("QKA1048", find("hien-dien"), [0,0,2,0], recipient, "upcoming"),
      makeOrder("QKA1051", find("xuan-phat-tai"), [1], recipient, "upcoming"),
      makeOrder("QKA1055", find("dong-chay-thanh-am"), [0,0,2], recipient, "pending")
    ];
    // Giữ các lần hủy ở bản Vé của tôi cũ.
    for (const order of initial) {
      if (old?.some(item => item.code === order.code && item.status === "cancelled")) {
        order.status = "cancelled";
      }
    }
    save(initial);
    return initial;
  }

  // Đơn mẫu đã nằm trong số liệu ban đầu. Hủy đơn mẫu thì trả lại vé.
  function stock(event, list = orders()) {
    return event.tiers.map(tier => {
      let left = tier.left;
      for (const order of list) {
        if (order.eventId !== event.id) continue;
        const qty = order.items.find(item => item.name === tier.name)?.qty || 0;
        const sample = ["QKA1048", "QKA1051", "QKA1055"].includes(order.code);
        if (sample && order.status === "cancelled") left += qty;
        if (!sample && order.status !== "cancelled") left -= qty;
      }
      return left;
    });
  }

  function book(id, quantities, recipient) {
    const event = find(id);
    if (!signedIn() || !event) return null;
    const list = orders();
    const left = stock(event, list);
    if (quantities.length !== left.length ||
        quantities.some((n,i) => !Number.isInteger(n) || n < 0 || n > left[i])) return null;
    const number = Math.max(1055, ...list.map(order => Number(order.code.slice(3)))) + 1;
    const order = makeOrder("QKA" + number, event, quantities, recipient, "upcoming");
    if (order.quantity < 1 || order.quantity > 6) return null;
    save([order, ...list]);
    return order;
  }

  function cancel(code) {
    const list = orders();
    const order = list.find(item => item.code === code);
    if (!order || !["pending", "upcoming"].includes(order.status)) return;
    if (!confirm("Hủy toàn bộ " + order.quantity + " vé trong đơn #" + code + " – " + find(order.eventId).name + "?")) return;
    const latest = orders();
    const current = latest.find(item => item.code === code);
    if (!current || !["pending", "upcoming"].includes(current.status)) return;
    current.status = "cancelled";
    save(latest);
  }
  return { events, find, money, summary, orders, customer, signedIn, stock, book, cancel };
})();
