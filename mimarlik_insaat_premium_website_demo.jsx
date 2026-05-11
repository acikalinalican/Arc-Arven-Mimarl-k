export default function ArchitectureStudioWebsite() {
  return (
    <div className="bg-white text-neutral-900 font-sans">
      {/* HERO */}
      <section
        className="relative h-screen bg-cover bg-center flex items-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=1800&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="max-w-3xl text-white space-y-6">
            <p className="uppercase tracking-[0.3em] text-sm text-neutral-300">
              Mimarlık • İç Mimari • Uygulama
            </p>

            <h1 className="text-5xl md:text-7xl font-light leading-tight">
              Tasarımdan uygulamaya.
              <br />
              Tek ekip. Tek vizyon.
            </h1>

            <p className="text-lg text-neutral-200 leading-relaxed max-w-2xl">
              Villa, mağaza, kafe, ofis ve özel yaşam alanlarında modern
              mimari çözümler üretiyoruz. İnsanlar artık sadece proje değil,
              güven satın alıyor. Çok dramatik ama doğru.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button className="bg-white text-black px-8 py-4 rounded-2xl text-sm font-medium hover:scale-105 transition">
                Projeleri İncele
              </button>

              <button className="border border-white text-white px-8 py-4 rounded-2xl text-sm font-medium hover:bg-white hover:text-black transition">
                WhatsApp İletişim
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-28 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="uppercase tracking-[0.25em] text-sm text-neutral-500 mb-6">
              Hakkımızda
            </p>

            <h2 className="text-4xl md:text-5xl font-light leading-tight mb-8">
              Mimari estetik ile
              <br />
              gerçek uygulama deneyimi.
            </h2>

            <p className="text-neutral-600 leading-relaxed text-lg mb-6">
              Tasarım sürecinden anahtar teslim uygulamaya kadar tüm
              operasyonları tek merkezden yönetiyoruz. Böylece projeler sadece
              güzel görünmekle kalmıyor, gerçekten uygulanabilir oluyor.
            </p>

            <p className="text-neutral-600 leading-relaxed text-lg">
              Çünkü sektörde bazı çizimler fizik kurallarına karşı kişisel bir
              savaş açmış gibi görünüyor.
            </p>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1600&auto=format&fit=crop"
              className="rounded-3xl shadow-2xl object-cover h-[650px] w-full"
            />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-neutral-100 py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <p className="uppercase tracking-[0.25em] text-sm text-neutral-500 mb-4">
              Hizmetler
            </p>

            <h2 className="text-4xl md:text-5xl font-light">
              Uçtan uca proje yönetimi.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              'Mimari Tasarım',
              'İç Mimari',
              '3D Görselleştirme',
              'Anahtar Teslim Uygulama',
              'Kafe & Mağaza Tasarımı',
              'Villa Projeleri',
            ].map((service) => (
              <div
                key={service}
                className="bg-white p-10 rounded-3xl shadow-sm hover:-translate-y-2 transition"
              >
                <div className="text-5xl font-light text-neutral-300 mb-6">
                  0{Math.floor(Math.random() * 9) + 1}
                </div>

                <h3 className="text-2xl font-medium mb-4">{service}</h3>

                <p className="text-neutral-600 leading-relaxed">
                  Fonksiyonel, estetik ve uygulanabilir çözümler ile yaşam
                  alanlarını yeniden tasarlıyoruz.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16 gap-8 flex-wrap">
            <div>
              <p className="uppercase tracking-[0.25em] text-sm text-neutral-500 mb-4">
                Projeler
              </p>

              <h2 className="text-4xl md:text-5xl font-light">
                Seçilmiş uygulamalar.
              </h2>
            </div>

            <p className="text-neutral-600 max-w-xl">
              Gerçek uygulama fotoğrafları güven oluşturur. İnsanlar artık
              render ile şantiye arasındaki farkı anlıyor. Teknoloji ilerledi,
              kandırmak zorlaştı.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {[
              {
                title: 'Modern Villa Projesi',
                image:
                  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop',
              },
              {
                title: 'Lüks Kafe Tasarımı',
                image:
                  'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1600&auto=format&fit=crop',
              },
              {
                title: 'Minimal Ofis Uygulaması',
                image:
                  'https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1600&auto=format&fit=crop',
              },
              {
                title: 'Özel İç Mekan Tasarımı',
                image:
                  'https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1600&auto=format&fit=crop',
              },
            ].map((project) => (
              <div key={project.title} className="group cursor-pointer">
                <div className="overflow-hidden rounded-3xl">
                  <img
                    src={project.image}
                    className="h-[500px] w-full object-cover group-hover:scale-105 transition duration-700"
                  />
                </div>

                <div className="pt-6 flex justify-between items-center">
                  <div>
                    <h3 className="text-2xl font-medium mb-2">
                      {project.title}
                    </h3>
                    <p className="text-neutral-500">2026 • Sakarya</p>
                  </div>

                  <div className="text-neutral-400 text-sm uppercase tracking-widest">
                    İncele
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-black text-white py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 text-center">
          {[
            ['+120', 'Tamamlanan Proje'],
            ['8+', 'Yıllık Deneyim'],
            ['%95', 'Müşteri Memnuniyeti'],
            ['24/7', 'Süreç Takibi'],
          ].map(([number, label]) => (
            <div key={label}>
              <div className="text-5xl font-light mb-4">{number}</div>
              <div className="text-neutral-400">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="py-28 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="uppercase tracking-[0.25em] text-sm text-neutral-500 mb-6">
            İletişim
          </p>

          <h2 className="text-4xl md:text-6xl font-light leading-tight mb-8">
            Projenizi birlikte
            <br />
            hayata geçirelim.
          </h2>

          <p className="text-neutral-600 text-lg leading-relaxed max-w-2xl mx-auto mb-12">
            Mimari proje, uygulama veya iç mekan dönüşüm süreçleri için bizimle
            iletişime geçebilirsiniz.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-black text-white px-10 py-5 rounded-2xl hover:scale-105 transition">
              WhatsApp İletişim
            </button>

            <button className="border border-black px-10 py-5 rounded-2xl hover:bg-black hover:text-white transition">
              Instagram
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-neutral-200 py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-6 text-sm text-neutral-500">
          <div>
            © 2026 Studio Architecture. Tüm hakları saklıdır.
          </div>

          <div className="flex gap-6">
            <span>Instagram</span>
            <span>WhatsApp</span>
            <span>Behance</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
