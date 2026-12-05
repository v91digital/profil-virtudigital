// @ts-nocheck
// Ported verbatim from the original single-file simulator. Returns trusted, static mock markup.
import type { DemoModule } from "./types"

export type DemoState = {
  demoPosCart: { sku: string; name: string; price: number; qty: number }[]
  demoPosPayMethod: string
  demoGpsCheckedIn: boolean
  demoLeaveStatus: Record<string, string>
  demoExecApproval: Record<string, string>
}

function escapeHTML(str: unknown) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

function formatRupiah(num: number) {
  return "Rp " + Math.round(num).toLocaleString("id-ID")
}

export function renderDemoSubView(cat: string, idx: number, mod: DemoModule, state: DemoState): string {
        // =====================================================================
        // CATEGORY A: V91 POS & INVENTORY (7 DISTINCT UI/UX DESIGNS)
        // =====================================================================
        if (cat === 'pos') {
          if (idx === 0) {
            // 0: Dashboard Omzet — KPI + 7-Day Revenue Bar Chart + Recent Transactions
            const days = [
              { d: 'Sen', h: 58, v: '9,2 Jt' },
              { d: 'Sel', h: 72, v: '11,4 Jt' },
              { d: 'Rab', h: 65, v: '10,3 Jt' },
              { d: 'Kam', h: 84, v: '13,1 Jt' },
              { d: 'Jum', h: 91, v: '14,2 Jt' },
              { d: 'Sab', h: 100, v: '15,6 Jt' },
              { d: 'Min', h: 95, v: '14,8 Jt' }
            ];
            return `
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                ${mod.kpis.map(k => `
                  <div class="rounded-2xl bg-navy-950/85 border border-white/10 p-4">
                    <div class="text-[10px] font-bold tracking-widest text-chrome-400 uppercase">${escapeHTML(k.label)}</div>
                    <div class="text-xl font-black mt-1.5 ${k.tone}">${escapeHTML(k.val)}</div>
                  </div>
                `).join('')}
              </div>
              <div class="grid grid-cols-1 xl:grid-cols-12 gap-4">
                <div class="xl:col-span-5 rounded-2xl bg-navy-950/80 border border-white/10 p-4 space-y-3">
                  <div class="flex items-center justify-between">
                    <span class="text-xs font-bold text-white">Tren Omzet 7 Hari</span>
                    <span class="text-[10px] font-bold text-emerald-400">+18.4% vs pekan lalu</span>
                  </div>
                  <div class="h-36 flex items-end justify-between gap-2 pt-4">
                    ${days.map(x => `
                      <div class="flex-1 flex flex-col items-center gap-1.5 group">
                        <span class="text-[9px] text-gold-300 opacity-80">${x.v}</span>
                        <div class="w-full rounded-t-lg bg-gradient-to-t from-gold-600/70 to-gold-300 transition-all group-hover:brightness-125" style="height:${Math.round(x.h * 0.9)}px"></div>
                        <span class="text-[10px] text-chrome-400">${x.d}</span>
                      </div>
                    `).join('')}
                  </div>
                </div>
                <div class="xl:col-span-7 rounded-2xl overflow-hidden border border-white/10 bg-navy-950/75">
                  <div class="px-4 py-3 border-b border-white/10 flex items-center justify-between">
                    <span class="text-xs font-bold text-white">Transaksi Terbaru Hari Ini</span>
                    <span class="text-[10px] text-gold-300">Auto-Sync Real-Time</span>
                  </div>
                  <div class="overflow-x-auto">
                    <table class="w-full text-left text-xs">
                      <thead class="bg-white/5 text-chrome-400 uppercase text-[10px]">
                        <tr><th class="px-3.5 py-2.5">No. Nota</th><th class="px-3.5 py-2.5">Pelanggan</th><th class="px-3.5 py-2.5">Metode</th><th class="px-3.5 py-2.5">Status</th><th class="px-3.5 py-2.5">Total</th></tr>
                      </thead>
                      <tbody class="divide-y divide-white/10 text-chrome-200">
                        <tr><td class="px-3.5 py-2.5 font-mono text-gold-300">INV-2611-089</td><td class="px-3.5 py-2.5">Toko Maju Jaya</td><td class="px-3.5 py-2.5">Transfer / QRIS</td><td class="px-3.5 py-2.5"><span class="px-2 py-0.5 rounded-full text-[10px] bg-emerald-500/20 text-emerald-300">Lunas</span></td><td class="px-3.5 py-2.5 font-bold">Rp 2.450.000</td></tr>
                        <tr><td class="px-3.5 py-2.5 font-mono text-gold-300">INV-2611-090</td><td class="px-3.5 py-2.5">Bpk. Hendra</td><td class="px-3.5 py-2.5">DP 50% (Piutang)</td><td class="px-3.5 py-2.5"><span class="px-2 py-0.5 rounded-full text-[10px] bg-amber-500/20 text-amber-300">Termin</span></td><td class="px-3.5 py-2.5 font-bold">Rp 1.800.000</td></tr>
                        <tr><td class="px-3.5 py-2.5 font-mono text-gold-300">INV-2611-091</td><td class="px-3.5 py-2.5">Kafe Kopi Senja</td><td class="px-3.5 py-2.5">Tunai Kasir</td><td class="px-3.5 py-2.5"><span class="px-2 py-0.5 rounded-full text-[10px] bg-emerald-500/20 text-emerald-300">Lunas</span></td><td class="px-3.5 py-2.5 font-bold">Rp 960.000</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            `;
          }
          if (idx === 1) {
            // 1: Kasir & Transaksi POS — Interactive Split-Screen POS Terminal
            const products = [
              { sku: 'PRD-001', name: 'Kopi Arabika Gayo 250g', price: 85000, stock: 34 },
              { sku: 'PRD-002', name: 'Minyak Goreng Premium 2L', price: 38000, stock: 62 },
              { sku: 'PRD-003', name: 'Gula Pasir Kristal 1kg', price: 17500, stock: 85 },
              { sku: 'PRD-004', name: 'Susu UHT Barista 1L', price: 24000, stock: 19 }
            ];
            const subtotal = state.demoPosCart.reduce((acc, it) => acc + it.price * it.qty, 0);
            return `
              <div class="grid grid-cols-1 xl:grid-cols-12 gap-4">
                <div class="xl:col-span-7 space-y-3">
                  <div class="flex items-center justify-between">
                    <span class="text-xs font-bold text-white">Katalog Cepat Kasir (Klik untuk Tambah)</span>
                    <span class="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 text-[10px] font-bold">Scanner Barcode Aktif</span>
                  </div>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    ${products.map(p => `
                      <button type="button" data-pos-add="${p.sku}" data-pos-name="${escapeHTML(p.name)}" data-pos-price="${p.price}" class="demo-pos-add rounded-2xl bg-navy-950/90 hover:bg-gold-500/10 border border-white/10 hover:border-gold-400/50 p-3.5 text-left transition-all flex items-center justify-between gap-2">
                        <div>
                          <div class="text-[10px] font-mono text-chrome-400">${p.sku} • Stok: ${p.stock}</div>
                          <div class="text-xs font-bold text-white mt-0.5">${escapeHTML(p.name)}</div>
                          <div class="text-xs font-extrabold text-gold-300 mt-1">${formatRupiah(p.price)}</div>
                        </div>
                        <span class="w-8 h-8 rounded-xl bg-gold-500/20 text-gold-300 flex items-center justify-center font-black text-base">+</span>
                      </button>
                    `).join('')}
                  </div>
                </div>
                <div class="xl:col-span-5 rounded-2xl bg-navy-950 border border-gold-400/35 p-4 flex flex-col justify-between gap-4">
                  <div class="space-y-2.5">
                    <div class="flex items-center justify-between border-b border-white/10 pb-2">
                      <span class="text-xs font-bold text-gold-300">Keranjang Transaksi</span>
                      <button id="demoPosClearBtn" type="button" class="text-[10px] text-red-300 hover:underline">Kosongkan</button>
                    </div>
                    ${state.demoPosCart.length === 0 ? '<div class="py-6 text-center text-xs text-chrome-400">Klik produk di samping untuk menambahkan.</div>' : `
                      <div class="space-y-2 max-h-40 overflow-y-auto pr-1">
                        ${state.demoPosCart.map((c, i) => `
                          <div class="flex items-center justify-between gap-2 text-xs bg-white/5 rounded-xl px-3 py-2">
                            <div class="min-w-0">
                              <div class="font-semibold text-white truncate">${escapeHTML(c.name)}</div>
                              <div class="text-[10px] text-chrome-400">${c.qty} x ${formatRupiah(c.price)}</div>
                            </div>
                            <div class="flex items-center gap-2 shrink-0">
                              <span class="font-bold text-gold-300">${formatRupiah(c.price * c.qty)}</span>
                              <button type="button" data-pos-rem="${i}" class="demo-pos-rem text-red-400 hover:text-red-300 font-bold px-1">&times;</button>
                            </div>
                          </div>
                        `).join('')}
                      </div>
                    `}
                  </div>
                  <div class="space-y-3 pt-2 border-t border-white/10">
                    <div class="flex justify-between items-center text-sm">
                      <span class="text-chrome-300 font-medium">Total Tagihan</span>
                      <span class="text-lg font-black text-gold-metallic">${formatRupiah(subtotal)}</span>
                    </div>
                    <div class="grid grid-cols-3 gap-1.5">
                      ${['QRIS / Transfer', 'Tunai', 'DP 50%'].map(m => `
                        <button type="button" data-pos-pay="${m}" class="demo-pos-pay py-1.5 rounded-lg text-[10px] font-bold border ${state.demoPosPayMethod === m ? 'bg-gold-500/20 border-gold-400 text-gold-300' : 'bg-white/5 border-white/10 text-chrome-300'}">${m}</button>
                      `).join('')}
                    </div>
                    <button id="demoPosCheckoutBtn" type="button" class="btn-gold w-full py-2.5 rounded-xl text-xs">Simulasi Bayar &amp; Cetak Struk Thermal</button>
                  </div>
                </div>
              </div>
            `;
          }
          if (idx === 2) {
            // 2: Master Produk & Barcode — Visual Barcode Cards
            const items = [
              { sku: '899100210451', name: 'Kopi Arabika Gayo 250g', buy: 'Rp 58.000', sell: 'Rp 85.000', margin: '31.8%', cat: 'Minuman' },
              { sku: '899100210882', name: 'Minyak Goreng Premium 2L', buy: 'Rp 32.500', sell: 'Rp 38.000', margin: '14.5%', cat: 'Sembako' },
              { sku: '899100210913', name: 'Sirup Hazelnut Barista 750ml', buy: 'Rp 74.000', sell: 'Rp 115.000', margin: '35.6%', cat: 'Bahan Kafe' },
              { sku: '899100210774', name: 'Cup Paper 12oz (Pack 50)', buy: 'Rp 21.000', sell: 'Rp 32.000', margin: '34.4%', cat: 'Kemasan' }
            ];
            return `
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                ${items.map(it => `
                  <div class="rounded-2xl bg-navy-950/90 border border-white/10 p-4 space-y-3">
                    <div class="flex items-start justify-between gap-2">
                      <div>
                        <span class="px-2 py-0.5 rounded bg-gold-500/15 text-gold-300 text-[10px] font-bold">${it.cat}</span>
                        <h4 class="text-sm font-bold text-white mt-1.5">${it.name}</h4>
                      </div>
                      <span class="px-2 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 text-[10px] font-extrabold">Margin ${it.margin}</span>
                    </div>
                    <div class="rounded-xl bg-white p-2.5 flex flex-col items-center justify-center">
                      <div class="flex items-center gap-[2px] h-7">
                        ${[2,1,3,1,2,2,1,3,2,1,1,3,2,1,2,3,1,2,1,3,2,1].map(w => `<span class="bg-navy-950 h-full inline-block" style="width:${w}px"></span>`).join('')}
                      </div>
                      <div class="text-[10px] font-mono tracking-[0.25em] text-navy-950 font-bold mt-1">${it.sku}</div>
                    </div>
                    <div class="grid grid-cols-2 gap-2 text-xs pt-1">
                      <div class="rounded-lg bg-white/5 px-3 py-1.5"><span class="text-chrome-400 text-[10px] block">Harga Beli</span><strong class="text-white">${it.buy}</strong></div>
                      <div class="rounded-lg bg-white/5 px-3 py-1.5"><span class="text-chrome-400 text-[10px] block">Harga Jual</span><strong class="text-gold-300">${it.sell}</strong></div>
                    </div>
                  </div>
                `).join('')}
              </div>
            `;
          }
          if (idx === 3) {
            // 3: Stok Masuk / Opname — Warehouse Capacity & Low Stock Alerts
            return `
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div class="lg:col-span-6 rounded-2xl bg-navy-950/90 border border-white/10 p-4 space-y-3.5">
                  <div class="text-xs font-bold text-white">Kapasitas Stok Multi-Gudang</div>
                  ${[
                    { loc: 'Gudang Utama Cipayung', pct: 82, qty: '4.120 Unit', col: 'bg-gold-400' },
                    { loc: 'Cabang Retail Jakarta Timur', pct: 64, qty: '1.850 Unit', col: 'bg-emerald-400' },
                    { loc: 'Gudang Transit Bekasi', pct: 38, qty: '940 Unit', col: 'bg-blue-400' }
                  ].map(g => `
                    <div class="space-y-1.5">
                      <div class="flex justify-between text-xs"><span class="text-chrome-200 font-medium">${g.loc}</span><span class="text-gold-300 font-bold">${g.qty} (${g.pct}%)</span></div>
                      <div class="h-2 rounded-full bg-white/10 overflow-hidden"><div class="h-full ${g.col} rounded-full" style="width:${g.pct}%"></div></div>
                    </div>
                  `).join('')}
                </div>
                <div class="lg:col-span-6 rounded-2xl bg-red-950/25 border border-red-500/35 p-4 space-y-2.5">
                  <div class="flex items-center justify-between">
                    <span class="text-xs font-bold text-red-300">Alert Stok Menipis (4 Item)</span>
                    <span class="text-[10px] text-amber-300 font-semibold">Perlu Restock PO</span>
                  </div>
                  ${[
                    { name: 'Susu UHT Barista 1L', sisa: '4 Karton', min: 'Min 10' },
                    { name: 'Cup Paper 12oz', sisa: '3 Pack', min: 'Min 15' },
                    { name: 'Sirup Vanilla 750ml', sisa: '2 Botol', min: 'Min 8' },
                    { name: 'Tutup Lid Dome', sisa: '5 Pack', min: 'Min 20' }
                  ].map(a => `
                    <div class="flex items-center justify-between rounded-xl bg-navy-950/80 px-3 py-2 text-xs">
                      <span class="text-white font-medium">${a.name}</span>
                      <span class="px-2 py-0.5 rounded bg-red-500/20 text-red-300 font-bold text-[10px]">${a.sisa} (${a.min})</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            `;
          }
          if (idx === 4) {
            // 4: Piutang & Cicilan (DP) — Payment Progress Cards
            const debts = [
              { inv: 'INV-2611-090', client: 'Bpk. Hendra', total: 'Rp 1.800.000', paid: 'Rp 900.000', pct: 50, due: 'Jatuh Tempo: 30 Nov 2026' },
              { inv: 'INV-2611-074', client: 'CV Berkah Grosir', total: 'Rp 6.500.000', paid: 'Rp 4.550.000', pct: 70, due: 'Jatuh Tempo: 05 Des 2026' },
              { inv: 'INV-2611-068', client: 'Toko Sinar Abadi', total: 'Rp 3.200.000', paid: 'Rp 960.000', pct: 30, due: 'Jatuh Tempo: 27 Nov 2026' }
            ];
            return `
              <div class="space-y-3">
                ${debts.map(d => `
                  <div class="rounded-2xl bg-navy-950/90 border border-white/10 p-4 space-y-2.5">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span class="text-[10px] font-mono text-gold-300">${d.inv}</span>
                        <div class="text-sm font-bold text-white">${d.client}</div>
                      </div>
                      <div class="text-right">
                        <div class="text-xs font-extrabold text-amber-300">Terbayar ${d.paid} / ${d.total}</div>
                        <div class="text-[10px] text-chrome-400">${d.due}</div>
                      </div>
                    </div>
                    <div class="h-2 rounded-full bg-white/10 overflow-hidden"><div class="h-full bg-gradient-to-r from-amber-500 to-gold-300 rounded-full" style="width:${d.pct}%"></div></div>
                    <div class="flex justify-between items-center text-[11px]">
                      <span class="text-chrome-400">Progres Pelunasan: <strong class="text-white">${d.pct}%</strong></span>
                      <button type="button" data-sim-toast="Pengingat tagihan otomatis untuk ${d.client} siap dikirim via WhatsApp." class="demo-sim-toast px-3 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-semibold">Kirim Pengingat WA</button>
                    </div>
                  </div>
                `).join('')}
              </div>
            `;
          }
          if (idx === 5) {
            // 5: Kas & Biaya Operasional — Dual Cashflow Ledger
            return `
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="rounded-2xl bg-emerald-950/20 border border-emerald-500/30 p-4 space-y-2.5">
                  <div class="flex justify-between items-center"><span class="text-xs font-bold text-emerald-300">Arus Kas Masuk (Hari Ini)</span><span class="text-sm font-black text-white">Rp 13.950.000</span></div>
                  <div class="divide-y divide-white/10 text-xs">
                    <div class="py-2 flex justify-between"><span>Penjualan Tunai &amp; QRIS</span><strong class="text-emerald-300">+Rp 11.450.000</strong></div>
                    <div class="py-2 flex justify-between"><span>Pelunasan Termin Toko Maju</span><strong class="text-emerald-300">+Rp 1.600.000</strong></div>
                    <div class="py-2 flex justify-between"><span>DP 50% Bpk. Hendra</span><strong class="text-emerald-300">+Rp 900.000</strong></div>
                  </div>
                </div>
                <div class="rounded-2xl bg-red-950/20 border border-red-500/30 p-4 space-y-2.5">
                  <div class="flex justify-between items-center"><span class="text-xs font-bold text-red-300">Biaya Operasional (Hari Ini)</span><span class="text-sm font-black text-white">Rp 1.840.000</span></div>
                  <div class="divide-y divide-white/10 text-xs">
                    <div class="py-2 flex justify-between"><span>Restock Bahan Kemasan</span><strong class="text-red-300">-Rp 890.000</strong></div>
                    <div class="py-2 flex justify-between"><span>BBM &amp; Pengiriman Kurir</span><strong class="text-red-300">-Rp 450.000</strong></div>
                    <div class="py-2 flex justify-between"><span>Token Listrik &amp; Internet Toko</span><strong class="text-red-300">-Rp 500.000</strong></div>
                  </div>
                </div>
              </div>
            `;
          }
          // 6: Laporan Laba Rugi — Executive P&L Statement
          return `
            <div class="rounded-2xl bg-navy-950/90 border border-gold-400/30 p-5 space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <div>
                  <div class="text-xs font-bold text-gold-300">LAPORAN LABA RUGI OTOMATIS</div>
                  <div class="text-[11px] text-chrome-400">Periode: November 2026 (Real-Time Terkonsolidasi)</div>
                </div>
                <button type="button" data-sim-toast="Laporan Laba Rugi November 2026 diekspor ke format PDF & Excel." class="demo-sim-toast px-3 py-1.5 rounded-lg bg-gold-500/20 border border-gold-400/40 text-gold-300 text-xs font-bold">Export PDF / Excel</button>
              </div>
              <div class="space-y-2 text-xs">
                <div class="flex justify-between py-1.5"><span class="text-chrome-200">Total Penjualan Bersih</span><strong class="text-white">Rp 342.500.000</strong></div>
                <div class="flex justify-between py-1.5"><span class="text-chrome-400">Harga Pokok Penjualan (HPP)</span><strong class="text-red-300">(Rp 218.200.000)</strong></div>
                <div class="flex justify-between py-2 border-y border-white/10 bg-white/5 px-3 rounded-lg"><span class="font-bold text-white">Laba Kotor (Gross Profit)</span><strong class="text-gold-300">Rp 124.300.000</strong></div>
                <div class="flex justify-between py-1.5"><span class="text-chrome-400">Total Beban Operasional &amp; Gaji</span><strong class="text-red-300">(Rp 52.800.000)</strong></div>
                <div class="flex justify-between py-3 px-4 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-sm">
                  <span class="font-extrabold text-emerald-300">LABA BERSIH (NET PROFIT • 20.9%)</span>
                  <strong class="font-black text-emerald-300">Rp 71.500.000</strong>
                </div>
              </div>
            </div>
          `;
        }

        // =====================================================================
        // CATEGORY B: V91 HR & PAYROLL (7 DISTINCT UI/UX DESIGNS)
        // =====================================================================
        if (cat === 'hr') {
          if (idx === 0) {
            return `
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                ${mod.kpis.map(k => `
                  <div class="rounded-2xl bg-navy-950/85 border border-white/10 p-4">
                    <div class="text-[10px] font-bold tracking-widest text-chrome-400 uppercase">${escapeHTML(k.label)}</div>
                    <div class="text-xl font-black mt-1.5 ${k.tone}">${escapeHTML(k.val)}</div>
                  </div>
                `).join('')}
              </div>
              <div class="rounded-2xl overflow-hidden border border-white/10 bg-navy-950/75">
                <div class="overflow-x-auto">
                  <table class="w-full text-left text-xs">
                    <thead class="bg-white/5 text-chrome-300 uppercase text-[10px]">
                      <tr><th class="px-4 py-3">Nama Karyawan</th><th class="px-4 py-3">Divisi</th><th class="px-4 py-3">Jam Masuk</th><th class="px-4 py-3">Validasi Lokasi</th><th class="px-4 py-3">Status</th></tr>
                    </thead>
                    <tbody class="divide-y divide-white/10 text-chrome-200">
                      <tr><td class="px-4 py-3 font-semibold text-white">Rina Kartika</td><td class="px-4 py-3">Operasional</td><td class="px-4 py-3">07:54 WIB</td><td class="px-4 py-3">Radius Kantor (12m)</td><td class="px-4 py-3"><span class="px-2 py-0.5 rounded-full text-[10px] bg-emerald-500/20 text-emerald-300">Valid</span></td></tr>
                      <tr><td class="px-4 py-3 font-semibold text-white">Dimas Prakoso</td><td class="px-4 py-3">Logistik</td><td class="px-4 py-3">08:02 WIB</td><td class="px-4 py-3">Gudang Cipayung</td><td class="px-4 py-3"><span class="px-2 py-0.5 rounded-full text-[10px] bg-emerald-500/20 text-emerald-300">Valid</span></td></tr>
                      <tr><td class="px-4 py-3 font-semibold text-white">Sari Wulandari</td><td class="px-4 py-3">Keuangan</td><td class="px-4 py-3">07:48 WIB</td><td class="px-4 py-3">Radius Kantor (8m)</td><td class="px-4 py-3"><span class="px-2 py-0.5 rounded-full text-[10px] bg-emerald-500/20 text-emerald-300">Valid</span></td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            `;
          }
          if (idx === 1) {
            // Data Induk Karyawan — Profile Cards
            const staff = [
              { init: 'RK', name: 'Rina Kartika', nip: 'V91-EMP-014', role: 'Supervisor Operasional', type: 'PKWTT (Tetap)', join: '2024' },
              { init: 'DP', name: 'Dimas Prakoso', nip: 'V91-EMP-021', role: 'Koordinator Logistik', type: 'PKWTT (Tetap)', join: '2024' },
              { init: 'SW', name: 'Sari Wulandari', nip: 'V91-EMP-028', role: 'Staf Finance & Kas', type: 'PKWT (Kontrak)', join: '2025' },
              { init: 'AF', name: 'Arif Firmansyah', nip: 'V91-EMP-033', role: 'Teknisi Lapangan', type: 'PKWT (Kontrak)', join: '2026' }
            ];
            return `
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                ${staff.map(s => `
                  <div class="rounded-2xl bg-navy-950/90 border border-white/10 p-4 flex items-center gap-3.5">
                    <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 text-navy-950 font-black text-sm flex items-center justify-center shrink-0">${s.init}</div>
                    <div class="min-w-0 flex-1">
                      <div class="text-sm font-bold text-white truncate">${s.name}</div>
                      <div class="text-xs text-gold-300">${s.role}</div>
                      <div class="text-[10px] text-chrome-400 mt-1 flex items-center gap-2">
                        <span class="font-mono">${s.nip}</span> • <span>${s.type}</span>
                      </div>
                    </div>
                  </div>
                `).join('')}
              </div>
            `;
          }
          if (idx === 2) {
            // Absensi Selfie & GPS — Geo-Fence Verification UI
            return `
              <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                <div class="md:col-span-6 rounded-2xl bg-navy-950 border border-gold-400/35 p-5 space-y-3 text-center">
                  <div class="w-20 h-20 mx-auto rounded-full border-2 ${state.demoGpsCheckedIn ? 'border-emerald-400 bg-emerald-500/15' : 'border-gold-400 bg-gold-500/15'} flex items-center justify-center">
                    <i data-lucide="map-pin" class="w-9 h-9 ${state.demoGpsCheckedIn ? 'text-emerald-400' : 'text-gold-400'}"></i>
                  </div>
                  <div class="text-sm font-bold text-white">${state.demoGpsCheckedIn ? 'Absensi Masuk Tercatat!' : 'Validasi Geo-Fencing Aktif'}</div>
                  <div class="text-[11px] font-mono text-chrome-300 bg-white/5 rounded-lg py-1.5 px-3">Lat -6.3184, Lng 106.8992 • Radius 12m</div>
                  <div class="flex justify-center gap-2 text-[10px]">
                    <span class="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300">Anti-Fake GPS: Aman</span>
                    <span class="px-2.5 py-1 rounded-full bg-blue-500/15 text-blue-300">Liveness Selfie: Siap</span>
                  </div>
                  <button id="demoGpsBtn" type="button" class="btn-gold w-full py-2.5 rounded-xl text-xs">${state.demoGpsCheckedIn ? 'Reset Simulasi Absen' : 'Simulasi Check-In GPS & Selfie'}</button>
                </div>
                <div class="md:col-span-6 space-y-2.5 text-xs">
                  <div class="rounded-xl bg-navy-950/80 border border-white/10 p-3.5"><strong class="text-gold-300 block">1. Kunci Titik Koordinat Cabang</strong><span class="text-chrome-300">Karyawan hanya bisa absen di dalam radius 25m kantor/gudang terdaftar.</span></div>
                  <div class="rounded-xl bg-navy-950/80 border border-white/10 p-3.5"><strong class="text-gold-300 block">2. Foto Kamera Langsung (No Galeri)</strong><span class="text-chrome-300">Mencegah titip absen dengan watermark waktu & lokasi otomatis.</span></div>
                  <div class="rounded-xl bg-navy-950/80 border border-white/10 p-3.5"><strong class="text-gold-300 block">3. Sinkron Langsung ke Payroll</strong><span class="text-chrome-300">Keterlambatan & lembur otomatis dihitung ke slip gaji akhir bulan.</span></div>
                </div>
              </div>
            `;
          }
          if (idx === 3) {
            // Jadwal & Rotasi Shift — Weekly Matrix
            const shifts = [
              { name: 'Rina Kartika', d: ['Pagi', 'Pagi', 'Pagi', 'Pagi', 'Pagi', 'Siang', 'Libur'] },
              { name: 'Dimas Prakoso', d: ['Siang', 'Siang', 'Pagi', 'Pagi', 'Libur', 'Pagi', 'Pagi'] },
              { name: 'Arif Firmansyah', d: ['Pagi', 'Libur', 'Siang', 'Siang', 'Siang', 'Pagi', 'Pagi'] }
            ];
            const pill = (v) => v === 'Pagi' ? 'bg-gold-500/20 text-gold-300' : v === 'Siang' ? 'bg-blue-500/20 text-blue-300' : 'bg-white/10 text-chrome-400';
            return `
              <div class="rounded-2xl overflow-hidden border border-white/10 bg-navy-950/80">
                <div class="overflow-x-auto">
                  <table class="w-full text-center text-xs">
                    <thead class="bg-white/5 text-chrome-300 text-[10px] uppercase">
                      <tr><th class="px-3 py-3 text-left">Karyawan</th><th>Sen</th><th>Sel</th><th>Rab</th><th>Kam</th><th>Jum</th><th>Sab</th><th>Min</th></tr>
                    </thead>
                    <tbody class="divide-y divide-white/10">
                      ${shifts.map(s => `
                        <tr>
                          <td class="px-3 py-3 text-left font-bold text-white whitespace-nowrap">${s.name}</td>
                          ${s.d.map(v => `<td class="px-2 py-2.5"><span class="px-2 py-1 rounded-lg text-[10px] font-bold ${pill(v)}">${v}</span></td>`).join('')}
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
              </div>
            `;
          }
          if (idx === 4) {
            // Approval Cuti & Izin — Interactive Approve/Reject Queue
            const reqs = [
              { id: 'LV-01', name: 'Budi Pratama', div: 'Gudang', type: 'Cuti Tahunan (2 Hari)', date: '26–27 Nov 2026', quota: 'Sisa Kuota: 7 Hari' },
              { id: 'LV-02', name: 'Nadia Putri', div: 'Kasir', type: 'Izin Keperluan Keluarga', date: '28 Nov 2026', quota: 'Sisa Kuota: 9 Hari' }
            ];
            return `
              <div class="space-y-3">
                ${reqs.map(r => {
                  const st = state.demoLeaveStatus[r.id] || 'Menunggu';
                  const badge = st === 'Disetujui' ? 'bg-emerald-500/20 text-emerald-300' : st === 'Ditolak' ? 'bg-red-500/20 text-red-300' : 'bg-amber-500/20 text-amber-300';
                  return `
                    <div class="rounded-2xl bg-navy-950/90 border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div class="flex items-center gap-2">
                          <span class="text-sm font-bold text-white">${r.name}</span>
                          <span class="text-[10px] text-chrome-400">(${r.div})</span>
                          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${badge}">${st}</span>
                        </div>
                        <div class="text-xs text-gold-300 mt-1">${r.type} • ${r.date}</div>
                        <div class="text-[11px] text-chrome-400">${r.quota}</div>
                      </div>
                      <div class="flex items-center gap-2">
                        <button type="button" data-leave-id="${r.id}" data-leave-act="Disetujui" class="demo-leave-btn px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/35 text-emerald-300 text-xs font-bold">Setujui</button>
                        <button type="button" data-leave-id="${r.id}" data-leave-act="Ditolak" class="demo-leave-btn px-3 py-1.5 rounded-lg bg-red-500/15 hover:bg-red-500/30 text-red-300 text-xs font-bold">Tolak</button>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            `;
          }
          if (idx === 5) {
            // Hitung Lembur & KPI — Scorecard Progress Bars
            const kpis = [
              { name: 'Rina Kartika', score: 94, ot: '12 Jam Lembur', bonus: 'Rp 650.000' },
              { name: 'Sari Wulandari', score: 92, ot: '6 Jam Lembur', bonus: 'Rp 320.000' },
              { name: 'Dimas Prakoso', score: 89, ot: '16 Jam Lembur', bonus: 'Rp 840.000' }
            ];
            return `
              <div class="space-y-3">
                ${kpis.map(k => `
                  <div class="rounded-2xl bg-navy-950/90 border border-white/10 p-4 space-y-2">
                    <div class="flex justify-between items-center text-xs">
                      <span class="font-bold text-white">${k.name}</span>
                      <span class="text-gold-300 font-bold">KPI ${k.score}/100 • ${k.ot} (${k.bonus})</span>
                    </div>
                    <div class="h-2.5 rounded-full bg-white/10 overflow-hidden"><div class="h-full bg-gradient-to-r from-gold-500 to-emerald-400 rounded-full" style="width:${k.score}%"></div></div>
                  </div>
                `).join('')}
              </div>
            `;
          }
          // 6: Generate Slip Gaji — Digital Payslip Preview
          return `
            <div class="rounded-2xl bg-navy-950 border border-gold-400/35 p-5 space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <div>
                  <div class="text-xs font-extrabold text-gold-300">SLIP GAJI DIGITAL — NOVEMBER 2026</div>
                  <div class="text-xs text-chrome-300 mt-0.5">Rina Kartika (V91-EMP-014) • Supervisor Operasional</div>
                </div>
                <button type="button" data-sim-toast="Slip Gaji Digital PDF untuk Rina Kartika berhasil diunduh & dikirim ke WhatsApp." class="demo-sim-toast btn-gold px-3.5 py-1.5 rounded-lg text-xs">Unduh PDF Slip</button>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div class="space-y-1.5 bg-white/5 rounded-xl p-3.5">
                  <div class="font-bold text-emerald-300 mb-1">Penerimaan</div>
                  <div class="flex justify-between"><span>Gaji Pokok</span><strong>Rp 5.500.000</strong></div>
                  <div class="flex justify-between"><span>Tunjangan Jabatan &amp; Makan</span><strong>Rp 1.250.000</strong></div>
                  <div class="flex justify-between"><span>Lembur Terverifikasi (12 Jam)</span><strong>Rp 650.000</strong></div>
                </div>
                <div class="space-y-1.5 bg-white/5 rounded-xl p-3.5">
                  <div class="font-bold text-red-300 mb-1">Potongan</div>
                  <div class="flex justify-between"><span>BPJS Kesehatan &amp; TK</span><strong>Rp 220.000</strong></div>
                  <div class="flex justify-between"><span>Keterlambatan (0 Menit)</span><strong>Rp 0</strong></div>
                </div>
              </div>
              <div class="flex justify-between items-center rounded-xl bg-emerald-500/15 border border-emerald-400/40 px-4 py-3 text-sm">
                <span class="font-bold text-emerald-300">TAKE HOME PAY (BERSIH)</span>
                <strong class="font-black text-white">Rp 7.180.000</strong>
              </div>
            </div>
          `;
        }

        // =====================================================================
        // CATEGORY C: V91 E-SERVICE PORTAL (6 DISTINCT UI/UX DESIGNS)
        // =====================================================================
        if (cat === 'eservice') {
          if (idx === 0) {
            return `
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                ${mod.kpis.map(k => `
                  <div class="rounded-2xl bg-navy-950/85 border border-white/10 p-4">
                    <div class="text-[10px] font-bold tracking-widest text-chrome-400 uppercase">${escapeHTML(k.label)}</div>
                    <div class="text-xl font-black mt-1.5 ${k.tone}">${escapeHTML(k.val)}</div>
                  </div>
                `).join('')}
              </div>
              <div class="rounded-2xl overflow-hidden border border-white/10 bg-navy-950/75">
                <div class="overflow-x-auto">
                  <table class="w-full text-left text-xs">
                    <thead class="bg-white/5 text-chrome-300 uppercase text-[10px]">
                      <tr><th class="px-4 py-3">No. Tiket</th><th class="px-4 py-3">Jenis Layanan</th><th class="px-4 py-3">Pemohon</th><th class="px-4 py-3">Progres</th></tr>
                    </thead>
                    <tbody class="divide-y divide-white/10 text-chrome-200">
                      <tr><td class="px-4 py-3 font-mono text-gold-300">SRT-2026-411</td><td class="px-4 py-3">Surat Keterangan Domisili</td><td class="px-4 py-3">Ahmad Fauzi</td><td class="px-4 py-3"><span class="px-2 py-0.5 rounded-full text-[10px] bg-emerald-500/20 text-emerald-300">Siap Unduh PDF</span></td></tr>
                      <tr><td class="px-4 py-3 font-mono text-gold-300">ADU-2026-108</td><td class="px-4 py-3">Perbaikan Penerangan Jalan</td><td class="px-4 py-3">Warga RW 04</td><td class="px-4 py-3"><span class="px-2 py-0.5 rounded-full text-[10px] bg-blue-500/20 text-blue-300">Dalam Penanganan</span></td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            `;
          }
          if (idx === 1) {
            // Database Warga — Demographic Stats
            return `
              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div class="rounded-2xl bg-navy-950/90 border border-white/10 p-4"><div class="text-[10px] text-chrome-400 uppercase">Total Kepala Keluarga</div><div class="text-2xl font-black text-gold-metallic mt-1">1.248 KK</div></div>
                <div class="rounded-2xl bg-navy-950/90 border border-white/10 p-4"><div class="text-[10px] text-chrome-400 uppercase">Total Penduduk Terdata</div><div class="text-2xl font-black text-white mt-1">4.620 Jiwa</div></div>
                <div class="rounded-2xl bg-navy-950/90 border border-white/10 p-4"><div class="text-[10px] text-chrome-400 uppercase">Cakupan Wilayah</div><div class="text-2xl font-black text-emerald-400 mt-1">8 RW / 42 RT</div></div>
              </div>
              <div class="rounded-2xl bg-navy-950/85 border border-white/10 p-4 space-y-2.5 text-xs">
                <div class="font-bold text-white">Distribusi Warga Per RW Teratas</div>
                ${[{ rw: 'RW 04 — Cipayung Timur', n: '812 Jiwa', p: 88 }, { rw: 'RW 02 — Cipayung Tengah', n: '745 Jiwa', p: 79 }, { rw: 'RW 01 — Cipayung Barat', n: '680 Jiwa', p: 71 }].map(x => `
                  <div class="space-y-1"><div class="flex justify-between"><span>${x.rw}</span><strong class="text-gold-300">${x.n}</strong></div><div class="h-2 rounded-full bg-white/10"><div class="h-full bg-gold-400 rounded-full" style="width:${x.p}%"></div></div></div>
                `).join('')}
              </div>
            `;
          }
          if (idx === 2) {
            // Pengajuan Surat Online — Pipeline + Ready PDF
            return `
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-[11px]">
                <div class="rounded-xl bg-white/5 border border-white/10 p-3"><div class="text-gold-300 font-black">1. Pengajuan</div><div class="text-chrome-400 mt-0.5">Via HP Warga</div></div>
                <div class="rounded-xl bg-white/5 border border-white/10 p-3"><div class="text-gold-300 font-black">2. Verifikasi</div><div class="text-chrome-400 mt-0.5">Admin RT/RW</div></div>
                <div class="rounded-xl bg-white/5 border border-white/10 p-3"><div class="text-gold-300 font-black">3. TTD QR</div><div class="text-chrome-400 mt-0.5">Validasi Digital</div></div>
                <div class="rounded-xl bg-emerald-500/15 border border-emerald-400/35 p-3"><div class="text-emerald-300 font-black">4. Unduh PDF</div><div class="text-emerald-200 mt-0.5">Otomatis Siap</div></div>
              </div>
              <div class="space-y-2.5">
                ${[
                  { id: 'SRT-2026-411', type: 'Surat Keterangan Domisili', by: 'Ahmad Fauzi', st: 'Siap Unduh PDF' },
                  { id: 'SRT-2026-412', type: 'Surat Keterangan Usaha (UMKM)', by: 'Ibu Ratna Sari', st: 'Verifikasi QR' }
                ].map(s => `
                  <div class="rounded-xl bg-navy-950/90 border border-white/10 p-3.5 flex items-center justify-between gap-3 text-xs">
                    <div><span class="font-mono text-gold-300">${s.id}</span> • <strong class="text-white">${s.type}</strong><div class="text-[11px] text-chrome-400">Pemohon: ${s.by}</div></div>
                    <button type="button" data-sim-toast="Dokumen ${s.id} (${s.type}) dibuka dalam pratinjau PDF bertanda tangan QR." class="demo-sim-toast px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 font-bold text-[11px]">${s.st}</button>
                  </div>
                `).join('')}
              </div>
            `;
          }
          if (idx === 3) {
            // Tiket Pengaduan Publik — Ticket Timeline Tracker
            return `
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="rounded-2xl bg-navy-950/90 border border-blue-400/35 p-4 space-y-2.5">
                  <div class="flex justify-between items-center"><span class="font-mono text-xs text-gold-300">ADU-2026-108</span><span class="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-[10px] font-bold">Dalam Penanganan</span></div>
                  <div class="text-sm font-bold text-white">Perbaikan Penerangan Jalan Utama RW 04</div>
                  <div class="text-[11px] text-chrome-400">Pelapor: Warga RW 04 • Bukti Foto: Terlampir (2 Foto)</div>
                  <div class="pt-2 border-t border-white/10 text-[11px] text-emerald-300">Update Petugas: Tim teknisi sedang mengganti lampu LED tiang #14.</div>
                </div>
                <div class="rounded-2xl bg-navy-950/90 border border-emerald-400/35 p-4 space-y-2.5">
                  <div class="flex justify-between items-center"><span class="font-mono text-xs text-gold-300">ADU-2026-105</span><span class="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">Selesai 100%</span></div>
                  <div class="text-sm font-bold text-white">Pembersihan Saluran Air RT 02</div>
                  <div class="text-[11px] text-chrome-400">Pelapor: Pengurus RT 02 • Durasi Tindak Lanjut: 6 Jam</div>
                  <div class="pt-2 border-t border-white/10 text-[11px] text-chrome-300">Foto bukti penyelesaian telah diunggah &amp; dikonfirmasi warga.</div>
                </div>
              </div>
            `;
          }
          if (idx === 4) {
            // Arsip Dokumen Digital — Vault Folders
            const folders = [
              { name: 'Surat Masuk 2026', count: '1.140 Dok', code: 'ARS-SM' },
              { name: 'Surat Keluar & SK', count: '980 Dok', code: 'ARS-SK' },
              { name: 'Data Kependudukan', count: '860 Dok', code: 'ARS-DK' },
              { name: 'Laporan & Notulensi', count: '440 Dok', code: 'ARS-LP' }
            ];
            return `
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                ${folders.map(f => `
                  <div class="rounded-2xl bg-navy-950/90 border border-white/10 hover:border-gold-400/45 p-4 space-y-2 transition-all">
                    <div class="flex items-center justify-between"><i data-lucide="folder-open" class="w-6 h-6 text-gold-400"></i><span class="text-[10px] font-mono text-chrome-400">${f.code}</span></div>
                    <div class="text-xs font-bold text-white">${f.name}</div>
                    <div class="text-[11px] text-emerald-300 font-semibold">${f.count} Terindeks</div>
                  </div>
                `).join('')}
              </div>
            `;
          }
          // 5: Realisasi Anggaran — Transparency Progress Bars
          return `
            <div class="rounded-2xl bg-navy-950/90 border border-white/10 p-5 space-y-3.5">
              <div class="flex justify-between items-center text-xs"><strong class="text-gold-300">Papan Transparansi Realisasi Anggaran 2026</strong><span class="text-emerald-300 font-bold">Total Serapan: 86.4%</span></div>
              ${[
                { name: 'Infrastruktur & Penerangan Lingkungan', real: 'Rp 215 Jt / Rp 240 Jt', pct: 90 },
                { name: 'Digitalisasi Pelayanan Publik', real: 'Rp 82 Jt / Rp 95 Jt', pct: 86 },
                { name: 'Bantuan Sosial & Kesehatan Warga', real: 'Rp 148 Jt / Rp 180 Jt', pct: 82 }
              ].map(b => `
                <div class="space-y-1.5 text-xs">
                  <div class="flex justify-between"><span class="text-white font-medium">${b.name}</span><span class="text-chrome-300">${b.real} (${b.pct}%)</span></div>
                  <div class="h-2.5 rounded-full bg-white/10 overflow-hidden"><div class="h-full bg-gradient-to-r from-gold-500 to-emerald-400 rounded-full" style="width:${b.pct}%"></div></div>
                </div>
              `).join('')}
            </div>
          `;
        }

        // =====================================================================
        // CATEGORY D: V91 EXECUTIVE SUITE (6 DISTINCT UI/UX DESIGNS)
        // =====================================================================
        if (idx === 0) {
          return `
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
              ${mod.kpis.map(k => `
                <div class="rounded-2xl bg-navy-950/85 border border-white/10 p-4">
                  <div class="text-[10px] font-bold tracking-widest text-chrome-400 uppercase">${escapeHTML(k.label)}</div>
                  <div class="text-xl font-black mt-1.5 ${k.tone}">${escapeHTML(k.val)}</div>
                </div>
              `).join('')}
            </div>
            <div class="rounded-2xl overflow-hidden border border-white/10 bg-navy-950/75">
              <div class="overflow-x-auto">
                <table class="w-full text-left text-xs">
                  <thead class="bg-white/5 text-chrome-300 uppercase text-[10px]">
                    <tr><th class="px-4 py-3">Modul Khusus</th><th class="px-4 py-3">Fitur Utama yang Dapat Dikustomisasi</th><th class="px-4 py-3">Target Pengguna</th></tr>
                  </thead>
                  <tbody class="divide-y divide-white/10 text-chrome-200">
                    <tr><td class="px-4 py-3 font-bold text-gold-300">CRM &amp; Loyalty</td><td class="px-4 py-3">Database pelanggan, riwayat order, poin member, komisi sales</td><td class="px-4 py-3">Distributor, Klinik, Jasa</td></tr>
                    <tr><td class="px-4 py-3 font-bold text-gold-300">Akademik &amp; Custom</td><td class="px-4 py-3">PPDB online, SPP, jadwal kelas, manajemen aset, workflow approval</td><td class="px-4 py-3">Sekolah, Yayasan, Korporasi</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          `;
        }
        if (idx === 1) {
          // CRM & Pipeline Prospek — Kanban Funnel
          const cols = [
            { stage: 'Prospek Baru', val: 'Rp 45 Jt', items: ['PT Sinar Logistik', 'Klinik Medika Utama'], col: 'border-chrome-400/30' },
            { stage: 'Presentasi & Demo', val: 'Rp 78 Jt', items: ['Yayasan Pendidikan Harapan', 'CV Karya Mandiri'], col: 'border-gold-400/40' },
            { stage: 'Closing Deal', val: 'Rp 120 Jt', items: ['Distributor Nusantara', 'Retail Berkah 6 Cabang'], col: 'border-emerald-400/45' }
          ];
          return `
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              ${cols.map(c => `
                <div class="rounded-2xl bg-navy-950/90 border ${c.col} p-4 space-y-2.5">
                  <div class="flex justify-between items-center"><span class="text-xs font-bold text-white">${c.stage}</span><span class="text-[11px] font-extrabold text-gold-300">${c.val}</span></div>
                  ${c.items.map(it => `<div class="rounded-xl bg-white/5 px-3 py-2 text-xs text-chrome-200 border border-white/5">${it}</div>`).join('')}
                </div>
              `).join('')}
            </div>
          `;
        }
        if (idx === 2) {
          // Manajemen Aset & Proyek — QR Assets + Project Milestones
          return `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="rounded-2xl bg-navy-950/90 border border-white/10 p-4 space-y-2.5 text-xs">
                <div class="font-bold text-gold-300">Inventaris Aset Berlabel QR</div>
                <div class="flex justify-between py-1.5 border-b border-white/10"><span>AST-QR-019 • Mobil Box Logistik</span><span class="text-emerald-300 font-bold">Baik</span></div>
                <div class="flex justify-between py-1.5 border-b border-white/10"><span>AST-QR-042 • Server Rack Cabang 1</span><span class="text-emerald-300 font-bold">Aktif</span></div>
                <div class="flex justify-between py-1.5"><span>AST-QR-055 • Mesin Kasir Thermal #4</span><span class="text-amber-300 font-bold">Jadwal Servis</span></div>
              </div>
              <div class="rounded-2xl bg-navy-950/90 border border-white/10 p-4 space-y-3 text-xs">
                <div class="font-bold text-gold-300">Timeline Proyek Aktif</div>
                <div><div class="flex justify-between mb-1"><span>Integrasi ERP 6 Cabang</span><strong class="text-emerald-300">85%</strong></div><div class="h-2 bg-white/10 rounded-full"><div class="h-full bg-emerald-400 rounded-full" style="width:85%"></div></div></div>
                <div><div class="flex justify-between mb-1"><span>Migrasi Data HRIS &amp; Payroll</span><strong class="text-gold-300">68%</strong></div><div class="h-2 bg-white/10 rounded-full"><div class="h-full bg-gold-400 rounded-full" style="width:68%"></div></div></div>
              </div>
            </div>
          `;
        }
        if (idx === 3) {
          // Akademik / Kursus / LMS — Portal Stats
          return `
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div class="rounded-2xl bg-navy-950/90 border border-white/10 p-4"><div class="text-[10px] text-chrome-400 uppercase">Pendaftar PPDB Online</div><div class="text-2xl font-black text-gold-metallic mt-1">312 Siswa</div></div>
              <div class="rounded-2xl bg-navy-950/90 border border-white/10 p-4"><div class="text-[10px] text-chrome-400 uppercase">Kepatuhan SPP Bulan Ini</div><div class="text-2xl font-black text-emerald-400 mt-1">96.2%</div></div>
              <div class="rounded-2xl bg-navy-950/90 border border-white/10 p-4"><div class="text-[10px] text-chrome-400 uppercase">Modul LMS &amp; Ujian Aktif</div><div class="text-2xl font-black text-white mt-1">48 Kelas</div></div>
            </div>
          `;
        }
        if (idx === 4) {
          // Approval Bertingkat — Interactive Multi-Tier Stepper
          const docs = [
            { id: 'APR-01', title: 'PO Pembelian Bahan Baku Cabang 3', amount: 'Rp 28.500.000', flow: 'Staff ✓ → Manajer ✓ → Direksi' },
            { id: 'APR-02', title: 'Pengajuan Anggaran Event Promo Q4', amount: 'Rp 12.000.000', flow: 'Staff ✓ → Manajer → Direksi' },
            { id: 'APR-03', title: 'Otorisasi Gaji & Lembur 6 Cabang', amount: 'Rp 145.000.000', flow: 'HR ✓ → Finance ✓ → Direksi' }
          ];
          return `
            <div class="space-y-3">
              ${docs.map(d => {
                const st = state.demoExecApproval[d.id] || 'Menunggu Direksi';
                const done = st === 'Disetujui Final';
                return `
                  <div class="rounded-2xl bg-navy-950/90 border ${done ? 'border-emerald-400/45' : 'border-gold-400/25'} p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div class="flex items-center gap-2"><span class="font-mono text-[10px] text-gold-300">${d.id}</span><span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${done ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'}">${st}</span></div>
                      <div class="text-sm font-bold text-white mt-1">${d.title}</div>
                      <div class="text-[11px] text-chrome-400">${d.flow} • Nilai: <strong class="text-gold-300">${d.amount}</strong></div>
                    </div>
                    <button type="button" data-exec-apr="${d.id}" class="demo-exec-apr-btn px-3.5 py-2 rounded-xl text-xs font-bold ${done ? 'bg-white/10 text-chrome-300' : 'btn-gold'}">${done ? 'Sudah Disetujui' : 'Approve Sekarang'}</button>
                  </div>
                `;
              }).join('')}
            </div>
          `;
        }
        // 5: Integrasi API & Multi-Cabang — Health Console
        return `
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div class="rounded-2xl bg-navy-950/90 border border-emerald-400/35 p-4 space-y-1.5">
              <div class="flex items-center justify-between"><strong class="text-white">WhatsApp Business API</strong><span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span></div>
              <div class="text-emerald-300 font-bold">Connected • 99.9% Uptime</div>
              <div class="text-[11px] text-chrome-400">Notifikasi struk, OTP, dan approval otomatis.</div>
            </div>
            <div class="rounded-2xl bg-navy-950/90 border border-emerald-400/35 p-4 space-y-1.5">
              <div class="flex items-center justify-between"><strong class="text-white">Payment Gateway QRIS/VA</strong><span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span></div>
              <div class="text-emerald-300 font-bold">Active • Auto-Reconcile</div>
              <div class="text-[11px] text-chrome-400">Pembayaran langsung tercatat lunas di kasir.</div>
            </div>
            <div class="rounded-2xl bg-navy-950/90 border border-gold-400/35 p-4 space-y-1.5">
              <div class="flex items-center justify-between"><strong class="text-white">Sync 6 Cabang Cloud</strong><span class="w-2.5 h-2.5 rounded-full bg-gold-400 animate-pulse"></span></div>
              <div class="text-gold-300 font-bold">Latency 42ms • Real-Time</div>
              <div class="text-[11px] text-chrome-400">Konsolidasi stok &amp; omzet lintas cabang.</div>
            </div>
          </div>
        `;
      }

