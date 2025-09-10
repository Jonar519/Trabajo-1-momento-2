import Image from "next/image";

export default function Home() {
  return (
    <main className="h-screen w-screen bg-indigo-50 dark:bg-gray-950 p-4 md:p-6 flex items-center justify-center">
      <section className="max-w-7xl w-full h-full mx-auto flex flex-col gap-4">
        {/* ===================== BLOQUE SUPERIOR ===================== */}
        <section className="flex flex-1 gap-4">
          {/* Columna izquierda */}
          <article className="flex-1 flex flex-col">
            <header className="flex flex-col md:flex-row bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-4 h-full">
              <figure className="md:w-1/3 w-full">
                <Image
                  src="/lakers.jpg"
                  alt="Lakers"
                  width={1000}
                  height={400}
                  className="rounded-xl object-cover w-full h-40 md:h-full"
                />
              </figure>
              <section className="flex-1 md:pl-5 mt-3 md:mt-0 flex flex-col justify-between">
                <h2 className="text-lg md:text-2xl font-bold leading-snug text-gray-900 dark:text-white">
                  Los Lakers buscan refuerzos para la próxima temporada
                </h2>
                <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 mt-2">
                  La directiva de Los Angeles Lakers analiza posibles fichajes para acompañar a LeBron James en su último año de contrato. El equipo angelino busca reforzar posiciones clave como la defensa perimetral y el tiro exterior, con el objetivo de volver a competir por el campeonato. Se han mencionado nombres importantes en la agencia libre, y la expectativa de los fanáticos crece a medida que se acerca el inicio de la temporada. Todo apunta a que los Lakers harán movimientos estratégicos para aprovechar al máximo el liderazgo de LeBron y Luka Doncic
                </p>
                <footer className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mt-3">
                  <Image
                    src="/marc.jpg"
                    alt="Marc Stein"
                    width={36}
                    height={36}
                    className="rounded-full border-2 border-indigo-500"
                  />
                  <address className="not-italic grid">
                    <span className="font-semibold text-gray-900 dark:text-white">
                      Marc Stein
                    </span>
                    <time dateTime="2025-09-9">Sep 9, 2025</time>
                  </address>
                </footer>
              </section>
            </header>
          </article>

          {/* Columna derecha */}
          <aside className="lg:w-1/5 flex flex-col">
            <nav className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-4 flex flex-col gap-4 h-full">
              {["🌍 Global", "💼 Negocios", "🎬 Entretenimiento", "🏀 Deportes", "💊 Salud", "⚖️ Politica", "🔬 Ciencia y Tecnología", "🎓 Education"].map((item) => (
                <button
                  key={item}
                  className="text-gray-700 dark:text-gray-300 hover:text-indigo-500 font-medium text-left transition"
                >
                  {item}
                </button>
              ))}
            </nav>
          </aside>
        </section>

        {/* ===================== BLOQUE INFERIOR ===================== */}
        <section className="flex flex-1 gap-4">
          {/* Columna izquierda - Coffee */}
          <article className="flex-[0.8] bg-white dark:bg-gray-900 rounded-2xl p-4 flex flex-col shadow-xl">
            <figure>
              <Image
                src="/victor.jpg"
                alt="Victor"
                width={600}
                height={400}
                className="rounded-xl mb-3 object-cover w-full h-36"
              />
            </figure>
            <h3 className="font-semibold text-base md:text-lg text-gray-900 dark:text-white">
              Victor Wembanyama sorprende en su año de novato
            </h3>
            <footer className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mt-2">
              <Image
                src="/adrian.jpg"
                alt="Adrian Wojnarowsk"
                width={28}
                height={28}
                className="rounded-full border border-indigo-400"
              />
              <span>
                Adrian Wojnarowsk • <time dateTime="2025-09-9">Sep 9, 2025</time>
              </span>
            </footer>
          </article>

          {/* Columna derecha */}
          <section className="flex-[3] flex flex-col gap-4">
            {/* Search + Building */}
            <section className="flex flex-1 gap-4">
              {/* Search bar */}
              <form className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-4 flex flex-col justify-between w-1/2">
                <label htmlFor="search" className="sr-only">
                  Buscar 
                </label>
                <div className="flex items-center border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
                  <input
                    id="search"
                    type="text"
                    placeholder="Buscar"
                    className="flex-1 p-2 text-sm outline-none text-gray-900 dark:text-white bg-transparent"
                  />
                  <button
                    type="submit"
                    className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 transition"
                  >
                    🔍
                  </button>
                </div>

                <menu className="flex flex-wrap gap-2 mt-2 text-gray-600 dark:text-gray-400">
                  {["#Política", "#Ciencia ", "#Cine", "#Tecnología"].map((tag) => (
                    <li
                      key={tag}
                      className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-xs"
                    >
                      {tag}
                    </li>
                  ))}
                </menu>
              </form>

              {/* Building card */}
              <article className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-4 flex gap-3 flex-1">
                <figure>
                  <Image
                    src="/corto.jpg"
                    alt="Short film"
                    width={400}
                    height={200}
                    className="rounded-xl object-cover w-32 h-28"
                  />
                </figure>
                <section className="flex flex-col justify-between">
                  <h2 className="text-lg">▶</h2>
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    Un cortometraje inspirador
                  </h3>
                  <p className="text-sm text-gray-500">👁 2,029</p>
                </section>
              </article>
            </section>

            {/* Alex Morrison */}
            <section className="flex flex-1 gap-4">
              <aside className="flex-1 flex bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-4">
                <figure className="w-1/3 flex justify-center">
                  <Image
                    src="/Adam.jpg"
                    alt="Adam Silver"
                    width={300}
                    height={300}
                    className="rounded-2xl object-cover h-36 w-28"
                  />
                </figure>

                <section className="flex-1 ml-4 flex flex-col justify-between">
                  <header>
                    <h3 className="font-bold text-gray-900 dark:text-white">
                      Adam Silver
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Comisionado de la NBA
                    </p>
                  </header>

                  <section className="bg-gray-100 dark:bg-gray-800 rounded-xl p-2 mt-2">
                    <ul className="flex justify-between text-xs text-gray-700 dark:text-gray-300">
                      <li>
                        Artículos: <strong>34</strong>
                      </li>
                      <li>
                        Seguidores: <strong>3.209</strong>
                      </li>
                      <li>
                        Rating: <strong>8.9</strong>
                      </li>
                    </ul>
                  </section>

                  <section className="flex gap-3 mt-2">
                    <button className="bg-white dark:bg-gray-700 dark:text-white text-gray-900 rounded-xl px-3 py-1 border border-gray-300 dark:border-gray-600 text-sm shadow">
                      Mensaje
                    </button>
                    <button className="bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl px-3 py-1 text-sm shadow">
                      Seguir
                    </button>
                  </section>
                </section>
              </aside>

              {/* Botones y etiquetas */}
              <section className="flex flex-col gap-3 w-1/3">
                {/* Botones */}
                <nav className="flex items-center justify-center gap-3">
                  <button className="bg-white dark:bg-gray-900 rounded-full shadow-lg w-10 h-10 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800">
                    ⬅
                  </button>
                  <button className="bg-white dark:bg-gray-900 rounded-full shadow-lg w-10 h-10 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800">
                    ➡
                  </button>
                </nav>

                {/* Recuadro etiquetas */}
                <menu className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-3 flex flex-wrap gap-2 items-center text-xs">
                  <li className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded text-gray-600 dark:text-gray-300">
                    Donald Trump
                  </li>
                  <li className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded text-gray-600 dark:text-gray-300">
                    USA
                  </li>
                  <li className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded text-gray-600 dark:text-gray-300">
                    Política
                  </li>
                  <li className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-300 rounded font-medium">
                    2020
                  </li>
                </menu>
              </section>
            </section>
          </section>
        </section>
      </section>
    </main>
  );
}
