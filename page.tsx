import Image from "next/image";

export default function Home() {
  return (
    <div>
    {/*Halaman 1*/}
      <section className="bg-emerald-800 relative overflow-hidden z-0">
        <div className="hidden md:block">
          <img className="w-50 absolute top-0 left-0 -z-10 opacity-50" src="image/pojok-kiri-atas.png" alt="Hiasan kiri-atas" />
          <img className="w-20 absolute bottom-0 right-0 -z-10 opacity-50" src="image/pojok-kanan-bawah.png" alt="Hiasan kanan-bawah" />
          <img className="w-65 absolute bottom-0 left-50 -z-10 opacity-50" src="image/bawah.png" alt="Hiasan bawah" />
          <img className="w-50 absolute top-0 right-10 -z-10 opacity-50" src="image/atas.png" alt="Hiasan atas" />
        </div>

        <nav className="bg-emerald-950/60 font-bold">
          <div className="px-6 container mx-auto flex items-center justify-between py-5 text-white text-m">
            <a className="w-35 text-3xl">AlyaIrsal</a>

            <div className="space-x-10 font-semibold text-lg hidden md:inline">
              <a className="hover:text-emerald-800">Home</a> 
              <a className="hover:text-emerald-800">About</a> 
              <a className="hover:text-emerald-800">Service</a> 
              <a className="hover:text-emerald-800">Portofolio</a> 
              <a className="hover:text-emerald-800">Contact</a>
            </div>

            <button className="md:hidden absolute items-center right-7 w-7">
              <img className="hover:opacity-10" src="image/garis3.png" alt="Garis 3" />
            </button>
          </div>
        </nav>

      <div className="mx-auto md:flex mt-10 gap-5 items-center space-x-1 container md:justify-center">
          <div className="md:w-3/6 w-full md:text-left text-center text-white px-6 mx-auto flex flex-col justify-center">
            <h4 className="text-4xl font-bold">I'm Alya Irdina<br/></h4>
            <h6 className="font-light text-amber-400">Part of The AlyaIrsal Team |</h6>
            <p className="py-3">Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam aliquid quis soluta, 
              vero fugiat, ducimus esse similique repellendus, impedit hic ipsum inventore!</p>
        </div>

        <img className="w-140 mr-0" src="image/gambar2.png" alt="Gambar 2"/>

      </div>
      </section>

      {/*Halaman 2*/}
      <section className="bg-emerald-900 pb-10 pt-5">
        <div className="px-6 mx-auto flex md:gap-15 gap-3 container items-center md:space-x-15 justify-center">
          <img className="w-70 mt-5" src="image/hp.png" alt="HP" />

          <div className="text-white text-left md:w-4/12 mt-10">
            <h6 className="text-amber-400 font-light py-2">About Us</h6>
            <h4 className="font-bold text-4xl py-3">My Real Life is Up to You? I<br/>am a <span className="text-amber-400">WordPress Developer</span></h4>
            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Aspernatur illum obcaecati eligendi laudantium quibusdam sint</p>

            <div className="grid grid-cols-2 mb-4 py-3">
            <ul>
              <li>✔ abcd</li>
              <li>✔ efgh</li>
              <li>✔ ijkl</li>
              <li>✔ mnop</li>
            </ul>
            <ul>
              <li>✔ qrst</li>
              <li>✔ uvwx</li>
              <li>✔ yz</li>
            </ul>

            <button className="bg-amber-400 rounded py-3 mt-10 text-black hover:bg-amber-500">Cv Download</button>
          </div>
          </div>
        </div>

        {/*Kotak*/}
        <div className="md:w-fit w-5/6 mx-auto px-6 mt-10 border-4 border-emerald-400/30 rounded text-white grid md:grid-cols-3 pb-5 gap-8">

          <div className="md:justify-self-start md:ml-10 justify-self-center"> 
          <h4 className="font-bold mb-3 mt-5 md:text-left text-center">Contact Now</h4>

          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center gap-3">
              <img className="w-5" src="image/email.png" alt="Email" />
              <span>alyaIr@gmail.com</span>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-2">
            <div className="flex items-center justify-center gap-3">
              <img className="w-5" src="image/telpon.png" alt="Telepon" />  
              <span>08**********</span>
            </div>
          </div>
          </div>

          <div className="justify-self-center"> 
          <h4 className="font-bold mb-3 mt-5 md:text-left text-center">Address</h4>

            <div className="flex items-center gap-3">
              <img className="w-5" src="image/pesawat.png" alt="Pesawat" />
              <span>Jl. Serba Ada no.10, Desa Angin, <br/> Kota Langit 12345</span>
            </div>
          </div>

          <div className="md:justify-self-end md:mr-15 justify-self-center"> 
          <h4 className="font-bold mb-3 mt-5">Social Media</h4>

          <div className="flex items-center gap-3"> 
              <img className="w-6 hover:opacity-50" src="image/ig.png" alt="IG" />
              <img className="w-6.5 hover:opacity-50" src="image/twitter.png" alt="X" />
              <img className="w-4.5 hover:opacity-50" src="image/facebook.png" alt="FB" />            
          </div>
          </div>
        </div>
      </section>

      {/*Halaman 3*/}
      <section className="bg-emerald-800 relative overflow-hidden z-0">
        <div className="hidden md:block">
          <img className="w-50 absolute top-0 left-0 -z-10 opacity-40" src="image/pojok-kiri-atas.png" alt="Hiasan kiri-atas" />
          <img className="w-20 absolute bottom-0 right-0 -z-10 opacity-40" src="image/pojok-kanan-bawah.png" alt="Hiasan kanan-bawah" />
          <img className="w-65 absolute bottom-0 left-50 -z-10 opacity-40" src="image/bawah.png" alt="Hiasan bawah" />
          <img className="w-50 absolute top-0 right-10 -z-10 opacity-40" src="image/atas.png" alt="Hiasan atas" />
        </div>

        <div className="text-white items-center pt-10 pb-10">
          <h4 className="text-center font-bold text-4xl">Our Service</h4>

          <div className="container flex items-center justify-center mx-auto mt-3 gap-1">
            <img className="w-4 h-2 opacity-70" src="image/garis.png" alt="Garis" />

            <img className="w-9 h-2" src="image/garis.png" alt="Garis" />

            <img className="w-4 h-2 opacity-70" src="image/garis.png" alt="Garis" />
          </div>

          {/*3 Kotak*/}
          <div className="mx-auto px-6 mt-10 flex items-center justify-center">
            <div className="grid md:grid-cols-3 gap-2 text-center text-white">
              <div className="bg-emerald-900 p-5 h-80 w-80 flex flex-col items-center text-center justify-center hover:h-82 hover:w-82">
                <img className="mx-auto w-17 mb-4" src="image/komputer.png" alt="Komputer" />
                <h3 className="font-bold text-lg mb-2">Web & Mobile Apps</h3>
                <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Est fuga similique esse.</p>
              </div>

              <div className="bg-emerald-900 p-5 h-80 w-80 flex flex-col items-center text-center justify-center hover:h-82 hover:w-82">
                <img className="mx-auto w-15 mb-4" src="image/service.png" alt="Servs" />
                <h3 className="font-bold text-lg mb-2">Web & Mobile Apps</h3>
                <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Est fuga similique esse.</p>
              </div>

              <div className="bg-emerald-900 p-5 h-80 w-80 flex flex-col items-center text-center justify-center hover:h-82 hover:w-82">
                <img className="mx-auto w-16 mb-4" src="image/diagram.png" alt="Diagram" />
                <h3 className="font-bold text-lg mb-2">SEO Marketing</h3>
                <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Est fuga similique esse.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*Halaman 4*/}
      <section className="bg-emerald-900">
        <div className="text-white pt-5 pb-10">
          <div className="mx-auto text-left md:w-1/2 w-5/6 mt-10 grid md:grid-cols-2 gap-15">

            {/*Kiri*/}
            <div className="md:text-left text-center">
              <h6 className="text-amber-400 font-light py-2">Our Story</h6>
              <h4 className="font-bold text-4xl py-3">Some History of Our Life, <br/>2009-2025</h4>

              <div className="container flex items-center md:justify-items-start justify-center mx-auto gap-1">
                <img className="w-4 h-2 opacity-70" src="image/garis.png" alt="Garis" />
                <img className="w-9 h-2" src="image/garis.png" alt="Garis" />
                <img className="w-4 h-2 opacity-70" src="image/garis.png" alt="Garis" />
              </div>

              <p className="mt-10">Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto, incidunt dolores officia recusandae magnam numqua</p>

              <div className="flex items-center md:justify-self-start justify-center gap-3 mt-3">
                <img className="w-12 rounded-full" src="image/profile.png" alt="Profil" />
                <span>
                  <h6 className="font-semibold text-amber-400 text-lg">Date of Birth</h6>
                  <h6 className="text-md">March 2009</h6>
                </span>
              </div>
            </div>

            {/*Kanan*/}
            <div>
                <div className="md:flex gap-3 md:text-left text-center">
                  <h5 className="font-bold text-lg">2009</h5>
                  <span><h6>Lorem ipsum, dolor sit amet consectetur adipisicing elit.</h6></span>
                </div>

                <div className="md:flex gap-3 mt-5 md:text-left text-center">
                  <h5 className="font-bold text-lg">2012</h5>
                  <span><h6>Lorem ipsum dolor sit amet consectetur adipisicing elit. Reprehenderit, laboriosam placeat corporis rerum commodi enim fuga eius molestiae tempore?</h6></span>
                </div>

                <div className="md:flex gap-3 mt-5 md:text-left text-center">
                  <h5 className="font-bold text-lg">2018</h5>
                  <span><h6>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Labore ratione tempore</h6></span>
                </div>

                <div className="md:flex gap-3 mt-5 md:text-left text-center">
                  <h5 className="font-bold text-lg">2023</h5>
                  <span><h6>Lorem ipsum, dolor sit amet consectetur adipisicing elit.</h6></span>
                </div>

                <div className="md:flex gap-3 mt-5 md:text-left text-center">
                  <h5 className="font-bold text-lg">2025</h5>
                  <span><h6>Lorem ipsum, dolor sit amet consectetur adipisicing elit.</h6></span>
                </div>

                <div className="flex justify-center mt-5">
                  <button className="bg-amber-400 rounded py-3 px-6 mt-5 text-black hover:bg-amber-500">Cv Download</button>
                </div>
            </div>

            
          </div>

          {/*kotak*/}
            <div className="container mx-auto mt-10">
            <div className="-px-10 bg-emerald-800 p-5 md:grid-cols-2 gap-40 md:flex items-center justify-center mt-5">
              <h4 className="font-bold text-4xl py-3 text-center">NewsLetter</h4>

              <div className="flex gap-10 items-center justify-center mb-5 mt-3">
                <input className="bg-white text-gray-400 px-4 py-2 rounded-sm focus:outline-none" type="email" placeholder="Enter Your Email"/>
                <button className="bg-amber-400 rounded py-2 px-6 text-black hover:bg-amber-500">Subscribe</button>
              </div>
            </div>
            </div>
        </div>
      </section>
    </div>
  );
}
