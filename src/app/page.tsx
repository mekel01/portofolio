import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="py-16 space-y-16">
      {/* Hero Section */}
      <section id="hero" className="flex flex-col items-center text-center space-y-6">
      <div className="w-40 h-40 overflow-hidden rounded-full shadow-lg">
  <Image
    src="/profilefix.png"
    alt="Profile"
    width={160}
    height={160}
    className="object-cover"
  />
</div>

        <h1 className="text-4xl font-bold">Michael Sharon Nathanael</h1>
        <p className="text-lg text-gray-600 max-w-xl">
          Mahasiswa Teknik Informatika Gunadarma dengan minat di bidang web development,
          pemrograman, dan software engineering.
        </p>
        <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white">
          <a href="#projects">Lihat Proyek</a>
        </Button>
      </section>

      {/* About Section */}
      <section id="about" className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Tentang Saya</h2>
        <p className="text-gray-700 leading-relaxed">
          Saya suka membangun aplikasi web modern dengan performa tinggi
          menggunakan teknologi seperti Next.js.Saya memiliki minat yang
          mendalam terkait dengan pengembangan web,analisis data,maupun desain.
        </p>
      </section>

      {/* Projects Section */}
      <section id="projects" className="space-y-6">
        <h2 className="text-2xl font-semibold border-b pb-2">Proyek</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold">Prototype Website Konser</h3>
            <p className="text-gray-600">
              Website pemesanan tiket konser dengan golang & css.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Kontak</h2>
        <p className="text-gray-700">
          Hubungi saya melalui email:
          <a
            href="mailto:michael@example.com"
            className="text-blue-600 hover:underline ml-1"
          >
            sharonnathanael@gmail.com
          </a>
        </p>
      </section>
    </main>
  );
}
