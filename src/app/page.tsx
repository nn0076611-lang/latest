import Image from "next/image";

export default function Home() {
  return (
    <div className="p-6 text-center">

      <h1 className="text-3xl font-bold mb-6">
        Explore Beautiful Destinations 🌍
      </h1>

      <div className="grid md:grid-cols-2 gap-6">

        <div className="bg-white p-4 rounded shadow">
          <Image
            src="/travel1.jpg"
            alt="Destination 1"
            width={500}
            height={300}
            className="rounded"
          />
          <h2 className="mt-2 font-semibold">Paris</h2>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <Image
            src="/travel2.jpg"
            alt="Destination 2"
            width={500}
            height={300}
            className="rounded"
          />
          <h2 className="mt-2 font-semibold">Dubai</h2>
        </div>

      </div>

    </div>
  );
}