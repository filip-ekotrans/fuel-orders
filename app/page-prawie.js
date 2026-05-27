"use client";

"use client";

export default function FuelOrderApp() {
  const products = [
    "Olej napędowy B7",
    "Olej napędowy B0",
    "Benzyna Pb95",
    "Olej opałowy",
  ];

  const escapeXml = (str = "") => {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&apos;");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const product = formData.get("product");

    let productId = "";

    if (product === "Olej napędowy B7" || product === "Olej napędowy B0") {
      productId = "31";
    } else if (product === "Olej opałowy") {
      productId = "32";
    } else if (product === "Benzyna Pb95") {
      productId = "33";
    }

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<Order>
  <TaxId>${escapeXml(formData.get("taxId"))}</TaxId>
  <Customer>${escapeXml(formData.get("customer"))}</Customer>
  <Product>
    <Id>${productId}</Id>
    <Name>${escapeXml(product)}</Name>
  </Product>
  <Quantity>${formData.get("quantity")}</Quantity>
  <Unit>L</Unit>
  <DeliveryDate>${formData.get("date")}</DeliveryDate>
  <Address>${escapeXml(formData.get("address"))}</Address>
  <Notes>${escapeXml(formData.get("notes") || "")}</Notes>
</Order>`;

    const subject = encodeURIComponent("Nowe zamówienie paliwa");
    const body = encodeURIComponent(xml);

    window.location.href = `mailto:app-order@ekotrans.pl?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex items-center justify-center">
      <div className="w-full max-w-xl bg-white rounded-3xl shadow-xl p-8">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold">Zamówienie paliwa</h1>
          <p className="text-gray-500 mt-2">
            Ekotrans — aplikacja zamówień
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-2">
              NIP lub PESEL
            </label>
            <input
              type="text"
              name="taxId"
              required
              inputMode="numeric"
              pattern="[0-9]+"
              className="w-full border rounded-xl p-3"
              placeholder="1234567890"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Nazwa klienta
            </label>
            <input
              name="customer"
              required
              className="w-full border rounded-xl p-3"
              placeholder="ABC Transport"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Produkt
            </label>
            <select
              name="product"
              required
              className="w-full border rounded-xl p-3"
            >
              <option value="">Wybierz produkt</option>
              {products.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Ilość (litry)
            </label>
            <input
              type="number"
              name="quantity"
              required
              min="1"
              className="w-full border rounded-xl p-3"
              placeholder="Np. 2000"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Data dostawy
            </label>
            <input
              type="date"
              name="date"
              required
              className="w-full border rounded-xl p-3"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Adres dostawy
            </label>
            <input
              name="address"
              required
              className="w-full border rounded-xl p-3"
              placeholder="Wrocław, ul. Przykładowa 1"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Uwagi
            </label>
            <textarea
              name="notes"
              className="w-full border rounded-xl p-3 min-h-[100px]"
              placeholder="Dodatkowe informacje"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white rounded-2xl p-4 text-lg font-semibold hover:opacity-90 transition"
          >
            Wyślij zamówienie
          </button>
        </form>
      </div>
    </div>
  );
}
