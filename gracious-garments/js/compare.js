

const PRODUCTS = [
  {
    id: 1, name: 'Classic Formal Shirt', brand: 'Van Heusen', category: 'Men',
    price: 40, fabric: 'Pure Cotton', sizes: 'S, M, L, XL', type: 'Formal',
    rating: 4.5, wash: 'Machine Wash 30°C', origin: 'pakistan',
    img: { src: "images/Van Heusen Formal Shirt.png" },
    features: ['Wrinkle-Free', 'Breathable', 'Anti-Shrink', 'Easy Iron']
  },
  {
    id: 2, name: 'Elegant wrap top', brand: 'Zara', category: 'Women',
    price: 45, fabric: 'Cotton Blend', sizes: 'M, L, XL', type: 'Casual',
    rating: 4.2, wash: 'Hand Wash Cold', origin: 'Spain',
    img: { src: "images/elegant wrap top.png" },
    features: ['Slim Fit', 'Stretch Fabric', 'Modern Cut']
  },
  {
    id: 3, name: 'Linen Formal Shirt', brand: 'Allen Solly', category: 'Men',
    price: 38, fabric: 'Linen', sizes: 'S, M, L', type: 'Formal',
    rating: 4.3, wash: 'Dry Clean Only', origin: 'pakistan',
    img: { src: "images/allen shirt.png" },
    features: ['Linen Comfort', 'Formal Look', 'Summer-Ready']
  },
  {
    id: 4, name: 'Slim Fit Jeans', brand: "Levi's", category: 'Men',
    price: 65, fabric: 'Denim (100% Cotton)', sizes: '28–38', type: 'Casual',
    rating: 4.7, wash: 'Machine Wash Cold', origin: 'USA',
    img: { src: "images/Levis Slim Fit Jeans.png" },
    features: ['Slim Fit', '5-Pocket Design', 'Durable', 'Stretch Comfort']
  },
  {
    id: 5, name: 'Running Shoes', brand: 'Nike', category: 'Men',
    price: 90, fabric: 'Mesh / Synthetic', sizes: '6–13 US', type: 'Sportswear',
    rating: 4.8, wash: 'Spot Clean', origin: 'Vietnam',
    img: { src: "images/Nike Air Running Shoes.png" },
    features: ['Air Cushion', 'Lightweight', 'Breathable Mesh', 'Durable Sole']
  },
  {
    id: 6, name: 'Floral Summer Dress', brand: 'Zara', category: 'Women',
    price: 55, fabric: 'Viscose', sizes: 'XS, S, M, L', type: 'Casual',
    rating: 4.6, wash: 'Hand Wash Cold', origin: 'Spain',
    img: { src: "images/Floral Summer Dress.png" },
    features: ['Floral Print', 'Lightweight', 'Midi Length', 'Elastic Waist']
  },
  {
    id: 7, name: 'Embroidered Kurti', brand: 'Gracious Garments', category: 'Women',
    price: 35, fabric: 'Cotton', sizes: 'XS–XXL', type: 'Ethnic Wear',
    rating: 4.9, wash: 'Gentle Machine Wash', origin: 'pakistan',
    img: { src: "images/Embroidered Kurti.png" },
    features: ['Hand Embroidery', 'Breathable Cotton', 'Festive Look', 'Easy Care']
  },
  {
    id: 8, name: 'Classic T-Shirt', brand: 'Adidas', category: 'Men',
    price: 35, fabric: 'Polyester Blend', sizes: 'S, M, L, XL, XXL', type: 'Sportswear',
    rating: 4.4, wash: 'Machine Wash 40°C', origin: 'China',
    img: { src: "images/Addidas Classic T-Shirt.png" },
    features: ['Moisture Wicking', 'Quick Dry', 'Classic Fit', 'UV Protection']
  }
];

document.addEventListener('DOMContentLoaded', () => {

  const selects = document.querySelectorAll('.compare-select');
  const tbody   = document.getElementById('compare-tbody');
  const rows    = document.getElementById('compare-rows');

  /* Populate selects */
  selects.forEach(sel => {
    PRODUCTS.forEach(p => {
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = `${p.brand} – ${p.name}`;
      sel.appendChild(opt);
    });
    sel.addEventListener('change', updateCompare);
  });

  /* Set defaults*/
  if (selects[0]) selects[0].value = 1;
  if (selects[1]) selects[1].value = 2;
  if (selects[2]) selects[2].value = 3;
  updateCompare();

  function updateCompare() {
    const selected = Array.from(selects)
      .map(s => PRODUCTS.find(p => p.id === parseInt(s.value)))
      .filter(Boolean);

    if (!rows) return;

    if (selected.length < 2) {
      rows.innerHTML = `<tr><td colspan="5" style="text-align:center;padding:40px;color:var(--text-muted);">Select at least 2 products to compare.</td></tr>`;
      return;
    }

  
    const imgRow = `<tr>
      <td style="font-weight:600;color:var(--text-muted);">Product</td>
      ${selected.map(p => `<td>
        <img src="${p.img.src}" alt="${p.name}" style="width:90px;height:110px;object-fit:cover;border-radius:8px;margin-bottom:8px;display:block;">
        <strong style="font-size:0.85rem;display:block">${p.name}</strong>
        <span style="font-size:0.72rem;color:var(--accent)">${p.brand}</span>
      </td>`).join('')}
    </tr>`;

    const price = selected.map(p => p.price);
    const minPrice = Math.min(...price);
    const maxRating = Math.max(...selected.map(p => p.rating));

    const dataRows = [
      { label: 'Price', key: 'price', format: p => `<strong>$${p.price}</strong>`, winner: p => p.price === minPrice },
      { label: 'Category', key: 'category', format: p => p.category },
      { label: 'Type', key: 'type', format: p => p.type },
      { label: 'Fabric', key: 'fabric', format: p => p.fabric },
      { label: 'Available Sizes', key: 'sizes', format: p => p.sizes },
      { label: 'Rating', key: 'rating', format: p => `<span class="stars">${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5 - Math.floor(p.rating))}</span> ${p.rating}`, winner: p => p.rating === maxRating },
      { label: 'Wash Care', key: 'wash', format: p => p.wash },
      { label: 'Country of Origin', key: 'origin', format: p => p.origin },
      { label: 'Key Features', key: 'features', format: p => p.features.map(f => `<span style="display:inline-block;background:var(--accent-light);color:var(--accent-dark);padding:2px 8px;border-radius:4px;font-size:0.68rem;margin:2px;">${f}</span>`).join('') }
    ].map(row => `<tr>
      <td>${row.label}</td>
      ${selected.map(p => `<td class="${row.winner && row.winner(p) ? 'compare-winner' : ''}">${row.format(p)}</td>`).join('')}
    </tr>`).join('');

    rows.innerHTML = imgRow + dataRows;
  }

  /* Add to compare from product pages */
  window.addToCompare = function(id) {
    const emptySelect = Array.from(selects).find(s => !s.value || s.value === '');
    if (emptySelect) {
      emptySelect.value = id;
    } else {
      selects[selects.length - 1].value = id;
    }
    updateCompare();
    if (window.showToast) window.showToast('<i class="fas fa-balance-scale"></i> Added to comparison');
  };

});
