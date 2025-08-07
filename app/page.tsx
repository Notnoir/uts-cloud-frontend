import Image from 'next/image'

type Produk = {
  id: number
  nama: string
  harga: number
  gambar_url: string
}

export default async function Home() {
  const res = await fetch('http://10.0.2.90:3000/api/produk', {
    cache: 'no-store',
  })
  const produk: Produk[] = await res.json()

  return (
    <main className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-10">
          Produk Terbaru
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {produk.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-md overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-xl"
            >
              <div className="relative w-full h-64">
                <Image
                  src={item.gambar_url}
                  alt={item.nama}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw,
                         (max-width: 1200px) 50vw,
                         33vw"
                  priority
                />
              </div>
              <div className="p-4">
                <h2 className="text-lg font-semibold text-gray-800">
                  {item.nama}
                </h2>
                <p className="text-green-600 font-bold text-lg mt-2">
                  Rp {item.harga.toLocaleString('id-ID')}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}

