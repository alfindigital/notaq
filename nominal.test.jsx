import { expect, mock, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { buildReceiptText } from "./src/lib/receipt";
import { calcNoteTotals } from "./src/lib/storage";

mock.module("@tanstack/react-router", () => ({
  createFileRoute: () => (options) => ({
    ...options, useParams: () => ({ noteId: "contoh" }), useSearch: () => ({}),
  }),
  useMatchRoute: () => () => false,
  useNavigate: () => () => {},
  Link: ({ children }) => <a>{children}</a>,
  Outlet: () => null,
}));

const { Route: Home } = await import("./src/routes/index");
const { Route: History } = await import("./src/routes/riwayat");
const { Route: Detail } = await import("./src/routes/riwayat.$noteId");
const note = {
  id: "contoh", number: "N-007", date: "2026-12-29T10:00:00Z",
  customerName: "Toko", customerPhone: "", tags: [], discount: 1000,
  items: [{ name: "Buku", price: 12500, cost: 7500, qty: 2 }],
};
const business = { name: "Warung" };

function render(Page, hideAmounts) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  client.setQueryData(["notes"], [note]);
  client.setQueryData(["business"], business);
  client.setQueryData(["presets"], [{ id: "p", ...note.items[0] }]);
  if (hideAmounts !== undefined) client.setQueryData(["prefs"], { hideAmounts });
  return renderToStaticMarkup(<QueryClientProvider client={client}><Page /></QueryClientProvider>);
}

for (const [label, route] of [["Riwayat", History], ["Detail dan gambar struk", Detail]]) {
  for (const hide of [true, undefined]) {
    test(label + (hide ? " saat disembunyikan" : " sebelum pengaturan terbaca"), () => {
      const html = render(route.component, hide);
      expect(html).toContain("N-007");
      expect(html.includes("Rp")).toBe(false);
      expect(html.match(/•••/g)?.length).toBeGreaterThanOrEqual(route === History ? 3 : 10);
    });
  }
  test(label + " saat ditampilkan", () => {
    const html = render(route.component, false);
    expect(html).toContain("Rp24.000");
    expect(html).toContain(route === History ? "Rp9.000" : "Rp12.500");
  });
}

test("teks struk mengikuti tampilan tanpa mengubah nilai nota", () => {
  const before = structuredClone(note);
  expect(buildReceiptText(note, business, true)).not.toContain("Rp");
  expect(buildReceiptText(note, business, false)).toContain("Rp24.000");
  expect(note).toEqual(before);
  expect(calcNoteTotals(note)).toEqual({ subtotal: 25000, modal: 15000, total: 24000, laba: 9000 });
});

test("Beranda menunggu pengaturan sebelum menampilkan nominal", () => {
  for (const state of [true, undefined]) {
    const html = render(Home.component, state);
    expect(html.includes("Rp24.000")).toBe(false);
    expect(html).toContain("•••");
  }
  expect(render(Home.component, false)).toContain("Rp24.000");
});

test("pemakai tahu bahwa harga pada struk juga disembunyikan", () => {
  expect(render(Detail.component, true)).toContain("Nominal pada struk juga disembunyikan.");
  expect(render(Detail.component, false)).not.toContain("Nominal pada struk juga disembunyikan.");
});

const { Route: Create } = await import("./src/routes/buat");
const { Route: Settings } = await import("./src/routes/pengaturan");

for (const [label, route] of [["Buat", Create], ["Pengaturan", Settings]]) {
  test(label + " menyamarkan harga dan kolom nominal tanpa menghapus preset", () => {
    const hidden = render(route.component, true);
    expect(hidden).toContain("Buku");
    expect(hidden.includes("Rp12.500")).toBe(false);
    expect(hidden).toContain("•••");
    expect(hidden).toContain('type="password"');
    expect(render(route.component, false)).toContain("Rp12.500");
  });
}
