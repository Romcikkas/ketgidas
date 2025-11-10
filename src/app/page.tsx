"use client";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-base-200 via-base-100 to-base-200">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            KET Gidas
          </h1>
          <p className="text-lg text-base-content/70">
            Svarbiausi kelių eismo taisyklių punktai trumpai ir aiškiai
          </p>
        </div>

        {/* Content */}
        <div className="space-y-4">
          <div className="collapse collapse-arrow bg-base-100 shadow-lg">
            <input type="checkbox" />
            <div className="collapse-title text-xl font-bold flex items-center gap-3">
              <span>II. Taisyklėse vartojamos sąvokos</span>
              <span className="badge badge-primary badge-md">3 p.</span>
            </div>
            <div className="collapse-content">
              <div className="space-y-4 pt-4">
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-primary">
                    3.1. Aptarnaujantysis transportas
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Transporto priemonės, priklausančios draudžiamaisiais kelio
                    ženklais pažymėtoje zonoje esančioms įmonėms, toje zonoje
                    gyvenantiems ar dirbantiems asmenims, arba atvežančios
                    krovinius į tą zoną ar juos paimti.
                  </p>
                </div>

                <div className="border-l-4 border-secondary pl-4">
                  <h3 className="font-semibold text-secondary">
                    3.2. Duoti kelią
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Reikalavimas sustoti ar nepradėti važiuoti, nedaryti
                    manevro, kuris priverstų kitus eismo dalyvius keisti kryptį
                    arba greitį.
                  </p>
                </div>

                <div className="border-l-4 border-accent pl-4">
                  <h3 className="font-semibold text-accent">
                    3.2.1. Dviračių gatvė
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Kelias, pažymėtas kelio ženklu &quot;Dviračių gatvė&quot;,
                    pabaiga – &quot;Dviračių gatvės pabaiga&quot;.
                  </p>
                </div>

                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-primary">
                    3.5. Geležinkelio pervaža
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Kelio susikirtimas su geležinkeliu viename lygyje.
                  </p>
                </div>

                <div className="border-l-4 border-secondary pl-4">
                  <h3 className="font-semibold text-secondary">
                    3.6. Gyvenamoji zona
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Teritorija, pažymėta kelio ženklu „Gyvenamoji zona&quot;,
                    pabaiga – „Gyvenamosios zonos pabaiga&quot;.
                  </p>
                </div>

                <div className="border-l-4 border-accent pl-4">
                  <h3 className="font-semibold text-accent">3.7. Kelias</h3>
                  <p className="text-sm text-base-content/80">
                    Eismui skirta žemės paviršiaus juosta per visą jos plotį:
                    važiuojamoji dalis, sankryžos, šaligatviai, kelkraščiai,
                    pėsčiųjų ir dviračių takai.
                  </p>
                </div>

                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-primary">
                    3.8. Kelkraštis
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Kelio elementas šalia važiuojamosios dalies, dengtas tokia
                    pat ar kitokia danga, nelaikomas šaligatviu, pėsčiųjų ar
                    dviračių taku.
                  </p>
                </div>

                <div className="border-l-4 border-secondary pl-4">
                  <h3 className="font-semibold text-secondary">
                    3.9. Lenkimas
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Vienos ar kelių važiuojančių transporto priemonių
                    apvažiavimas įvažiuojant į priešpriešinio eismo juostą.
                  </p>
                </div>

                <div className="border-l-4 border-accent pl-4">
                  <h3 className="font-semibold text-accent">
                    3.10. Mokyklinis autobusas
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Geltonas vaikų vežimo ženklais paženklintas autobusas,
                    kuriuo vežami vaikai į švietimo įstaigą ar iš jos.
                  </p>
                </div>

                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-primary">
                    3.11. Neįgaliojo vežimėlis
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Priemonė su ratais neįgaliajam, varoma rankomis ar
                    automatizuotomis sistemomis.
                  </p>
                </div>

                <div className="border-l-4 border-secondary pl-4">
                  <h3 className="font-semibold text-secondary">
                    3.12. Organizuota dviratininkų grupė
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Dviratininkų grupė iš anksto suplanuotame renginyje, lydima
                    motorinės transporto priemonės su oranžiniu švyturėliu ar
                    policijos.
                  </p>
                </div>

                <div className="border-l-4 border-accent pl-4">
                  <h3 className="font-semibold text-accent">
                    3.13. Organizuota pėsčiųjų grupė
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Suplanuotu maršrutu keliu judančių pėsčiųjų grupė su
                    lydinčiais asmenimis.
                  </p>
                </div>

                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-primary">
                    3.14. Pagrindinis kelias
                  </h3>
                  <p className="text-sm text-base-content/80 mb-2">
                    <strong>Pagrindinis kelias – tai:</strong>
                  </p>
                  <ul className="text-sm text-base-content/80 list-disc list-inside space-y-1">
                    <li>
                      Pažymėtas ženklais: „Pagrindinis kelias&quot;, „Sankryža
                      su šalutiniu keliu&quot;, „Šalutinis kelias iš
                      dešinės/kairės&quot;, „Automagistralė&quot;, „Automobilių
                      kelias&quot;
                    </li>
                    <li>
                      Kertamojo ar prisijungiančiojo kelio atžvilgiu; kito kelio
                      su ženklais „Duoti kelią&quot;, „Stop&quot;, „Gyvenamosios
                      zonos pabaiga&quot; atžvilgiu
                    </li>
                    <li>
                      <strong>Dangos pirmenybė:</strong> kietoji danga
                      (asfaltas, betonas, grindinys) &gt; birioji danga (skalda,
                      žvyras) &gt; be dangos (miškas, laukas)
                    </li>
                    <li>
                      <strong>Svarbu:</strong> šalutinio kelio ruožas su danga
                      prieš sankryžą nesuteikia jam pirmenybės
                    </li>
                    <li>Reguliuojamose sankryžose pagrindinio kelio nėra</li>
                  </ul>
                </div>

                <div className="border-l-4 border-secondary pl-4">
                  <h3 className="font-semibold text-secondary">
                    3.15. Persirikiavimas
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Eismo juostos keitimas neįvažiuojant į priešpriešinio eismo
                    juostą.
                  </p>
                </div>

                <div className="border-l-4 border-accent pl-4">
                  <h3 className="font-semibold text-accent">
                    3.16. Stovėjimo aikštelė
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Teritorija, skirta ar pritaikyta transporto priemonėms
                    stovėti.
                  </p>
                </div>

                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-primary">
                    3.17. Važiuojamųjų dalių sankirta
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Plotas, ribojamas tiesių linijų, įsivaizduojamų pratęsus
                    išorinius susikertančių važiuojamųjų dalių kraštus.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Bendrosios eismo dalyvių pareigos 4-13 p. */}
          <div className="collapse collapse-arrow bg-base-100 shadow-lg">
            <input type="checkbox" />
            <div className="collapse-title text-xl font-bold flex items-center gap-3">
              <span>III. Bendrosios eismo dalyvių pareigos</span>
              <span className="badge badge-primary badge-md">4-13 p.</span>
            </div>
            <div className="collapse-content">
              <div className="space-y-4 pt-4">
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-primary">
                    4. Savitarpio pagarba
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Eismo dalyvių elgesys grindžiamas savitarpio pagarba ir
                    atsargumu.
                  </p>
                </div>

                <div className="border-l-4 border-secondary pl-4">
                  <h3 className="font-semibold text-secondary">
                    5. Žinių reikalavimas
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Eismo dalyviai privalo išmanyti KET įstatymą, mokėti
                    Taisykles ir jų laikytis.
                  </p>
                </div>

                <div className="border-l-4 border-accent pl-4">
                  <h3 className="font-semibold text-accent">
                    7. Pareigūnų nurodymai
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Eismo dalyviai privalo paklusti tikrinančių pareigūnų ir
                    reguliuotojų reikalavimams bei vykdyti jų nurodymus.
                  </p>
                </div>

                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-primary">
                    8. Pirmenybė reguliavime
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Reguliuotojo nurodymai → šviesoforai → kelio ženklai → kelio
                    ženklinimas. Reguliuotojas turi pirmenybę prieš viską.
                  </p>
                </div>

                <div className="border-l-4 border-secondary pl-4">
                  <h3 className="font-semibold text-secondary">
                    9. Atsargumas
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Laikytis atsargumo priemonių, nekelti pavojaus kitiems,
                    nesudaryti kliūčių eismui.
                  </p>
                </div>

                <div className="border-l-4 border-accent pl-4">
                  <h3 className="font-semibold text-accent">10. Draudimai</h3>
                  <p className="text-sm text-base-content/80">
                    Draudžiama: savavališkai perkelti/uždengti ženklus, užtverti
                    kelią, gadinti kelio elementus, mėtyti šiukšles, teršti
                    aplinką.
                  </p>
                </div>

                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-primary">
                    11. Kliūtys kelyje
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Pastebėjus kliūtį ar pavojų – pašalinti, negalint – pranešti
                    policijai, pažymėti ir įspėti kitus.
                  </p>
                </div>

                <div className="border-l-4 border-error pl-4">
                  <h3 className="font-semibold text-error">
                    12. Specialiosios transporto priemonės ⚠️
                  </h3>
                  <p className="text-sm text-base-content/80 mb-2">
                    <strong>Nedelsdami duoti kelią</strong> specialiosioms TP su
                    mėlynais/raudonais švyturėliais ir garso signalais:
                  </p>
                  <ul className="text-sm text-base-content/80 list-disc list-inside space-y-1">
                    <li>
                      <strong>1 juosta:</strong> sustoti dešiniajame kelkraštyje
                    </li>
                    <li>
                      <strong>2+ juostos:</strong> kairėje juostoje – kuo
                      kairiau, dešinėse – kuo dešiniau (sudaryti avarinį
                      koridorių)
                    </li>
                    <li>
                      Su skiriamąja juosta – taikoma tik tai pačiai krypčiai
                    </li>
                  </ul>
                </div>

                <div className="border-l-4 border-warning pl-4">
                  <h3 className="font-semibold text-warning">
                    13. Oranžiniai švyturėliai
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Netrukdyti TP su oranžiniais švyturėliais atlikti pareigų.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4. Transporto priemonės vairuotojų reikalavimai 14-26 p. */}
          <div className="collapse collapse-arrow bg-base-100 shadow-lg">
            <input type="checkbox" />
            <div className="collapse-title text-xl font-bold flex items-center gap-3">
              <span>IV. Transporto priemonės vairuotojų reikalavimai</span>
              <span className="badge badge-primary badge-md">14-26 p.</span>
            </div>
            <div className="collapse-content">
              <div className="space-y-4 pt-4">
                <div className="border-l-4 border-error pl-4">
                  <h3 className="font-semibold text-error">
                    14. Kas negali vairuoti ⛔
                  </h3>
                  <p className="text-sm text-base-content/80">
                    <strong>Draudžiama vairuoti:</strong> neturint teisės,
                    neblaiviems, apsvaigusiems nuo narkotikų/psichotropų,
                    nepasinaudojus privalomu poilsiu, susirgus ar pavargus (jei
                    kyla pavojus). <strong>Draudžiama duoti TP vairuoti</strong>{" "}
                    tokiems asmenims.
                  </p>
                </div>

                <div className="border-l-4 border-warning pl-4">
                  <h3 className="font-semibold text-warning">
                    15. Techninė būklė 🔧
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Draudžiama vairuoti techniškai netvarkingą TP. Prieš
                    važiuojant patikrinti: būklę, pirmąją pagalbą, gesintuvą,
                    avarinio sustojimo ženklą. Sugendus – galima važiuoti į
                    remontą (išskyrus 234 p.).
                  </p>
                </div>

                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-primary">
                    16. Dokumentai 📄
                  </h3>
                  <p className="text-sm text-base-content/80 mb-2">
                    Vairuotojas privalo turėti ir pareigūno reikalavimu
                    pateikti:
                  </p>
                  <ul className="text-sm text-base-content/80 list-disc list-inside space-y-1">
                    <li>Vairuotojo pažymėjimą</li>
                    <li>TP registravimo dokumentus</li>
                    <li>Techninės apžiūros dokumentus</li>
                    <li>Privalomojo draudimo polisą</li>
                    <li>Dokumentus paduoti neišlipant (išlipti tik leidus)</li>
                  </ul>
                </div>

                <div className="border-l-4 border-error pl-4">
                  <h3 className="font-semibold text-error">
                    17. Blaivumo patikrinimas 🚨
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Policijos pareigūno reikalavimu privalo leistis
                    patikrinamam, ar nėra neblaivus ar apsvaigęs.
                  </p>
                </div>

                <div className="border-l-4 border-secondary pl-4">
                  <h3 className="font-semibold text-secondary">
                    18. Keleivių ir krovinio saugumas
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Užtikrinti saugumą kelionės metu. Draudžiama važiuoti, jei
                    yra keleivių/krovinių vežimo pažeidimų, keliančių pavojų.
                  </p>
                </div>

                <div className="border-l-4 border-accent pl-4">
                  <h3 className="font-semibold text-accent">
                    19. Motociklai ir keturračiai 🏍️
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Vairuoti abiem rankomis (išskyrus signalų rodymą).
                  </p>
                </div>

                <div className="border-l-4 border-warning pl-4">
                  <h3 className="font-semibold text-warning">
                    20. Mobilus telefonas 📱
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Draudžiama naudotis telefonu rankomis. Leistina: laisvų
                    rankų įranga, specialus laikiklis, TP įranga. Vengti
                    veiksmų, nesusijusių su vairavimu.
                  </p>
                </div>

                <div className="border-l-4 border-error pl-4">
                  <h3 className="font-semibold text-error">
                    21. Pirmoji pagalba ⚕️
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Vairuotojas privalo mokėti suteikti pirmąją pagalbą eismo
                    įvykio nukentėjusiesiems.
                  </p>
                </div>

                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-primary">
                    22. Ryškiaspalvė liemenė 🦺
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Išlipus iš TP tamsiuoju paros metu neapšviestame kelyje ar
                    esant blogam matomumui – privalo vilkėti ryškiaspalvę
                    liemenę su šviesą atspindinčiais elementais.
                  </p>
                </div>

                <div className="border-l-4 border-error pl-4">
                  <h3 className="font-semibold text-error">23. Lenktynės ⛔</h3>
                  <p className="text-sm text-base-content/80">
                    Draudžiama vairuoti neteisėtai organizuotose lenktynėse.
                  </p>
                </div>

                <div className="border-l-4 border-secondary pl-4">
                  <h3 className="font-semibold text-secondary">
                    24. Vaikai ir asmenys su negalia
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Imtis papildomų atsargumo priemonių, jei kelyje yra vaikų ar
                    asmenų su negalia.
                  </p>
                </div>

                <div className="border-l-4 border-accent pl-4">
                  <h3 className="font-semibold text-accent">
                    25. Darbo įranga
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Darbo įranga neturi uždengt šviesos prietaisų, numerio,
                    ženklų. Papildomos šviesos išjungti.
                  </p>
                </div>

                <div className="border-l-4 border-warning pl-4">
                  <h3 className="font-semibold text-warning">
                    26. Mokymo metu 📚
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Draudžiama įsiterpti tarp mokinio ir instruktoriaus. Mokinys
                    ir instruktorius privalo vilkėti ryškiaspalves liemenes su
                    ženklu „M&quot; / „VAIRAVIMO INSTRUKTORIUS&quot;.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 5. Vairuotojų pareigos pėstiesiems 27-35 p. */}
          <div className="collapse collapse-arrow bg-base-100 shadow-lg">
            <input type="checkbox" />
            <div className="collapse-title text-xl font-bold flex items-center gap-3">
              <span>V. Vairuotojų pareigos pėstiesiems</span>
              <span className="badge badge-primary badge-md">27-35 p.</span>
            </div>
            <div className="collapse-content">
              <div className="space-y-4 pt-4">
                <div className="border-l-4 border-warning pl-4">
                  <h3 className="font-semibold text-warning">
                    27. Praleisti pėsčiuosius 🚶
                  </h3>
                  <p className="text-sm text-base-content/80 mb-2">
                    <strong>Privaloma praleisti pėsčiąjį:</strong>
                  </p>
                  <ul className="text-sm text-base-content/80 list-disc list-inside space-y-1">
                    <li>
                      Įvažiuojant į kelią iš šalutinių teritorijų ar
                      išvažiuojant iš kelio
                    </li>
                    <li>
                      Sukant sankryžoje į bet kurią pusę – jei pėstysis įžengęs,
                      žengiantis arba stovi prie eismo juostos krašto ir laukia
                    </li>
                    <li>
                      Kelyje su 1 eismo juosta kiekviena kryptimi – praleisti
                      pėstįjį įžengusį į BET KURIĄ eismo juostą
                    </li>
                    <li>
                      <strong>Visada:</strong> važiuojant atbulas
                    </li>
                  </ul>
                </div>

                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-primary">
                    28. Reguliuojamoje sankryžoje 🚦
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Kai šviesoforas/reguliuotojas leidžia važiuoti, praleisti
                    pėstįjį, kuris įžengė į važiuojamąją dalį esant leidžiančiam
                    signalui ir nespėjo pereiti.
                  </p>
                </div>

                <div className="border-l-4 border-error pl-4">
                  <h3 className="font-semibold text-error">
                    29. Draudžiantis signalas 🛑
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Sustoti prieš "Stop" liniją, šviesoforą arba prieš
                    reguliuojamą pėsčiųjų perėją. <strong>Išimtis:</strong> jei
                    užsidegus geltonam signalui galėtum sustoti tik staigiai
                    stabdydamas – galima važiuoti toliau.
                  </p>
                </div>

                <div className="border-l-4 border-warning pl-4">
                  <h3 className="font-semibold text-warning">
                    30. Nereguliuojama pėsčiųjų perėja ⚠️
                  </h3>
                  <p className="text-sm text-base-content/80 mb-2">
                    <strong>Artėdamas prie perėjos:</strong>
                  </p>
                  <ul className="text-sm text-base-content/80 list-disc list-inside space-y-1">
                    <li>Sulėtinti greitį arba sustoti</li>
                    <li>
                      Praleisti pėstįjį, jei jis įžengęs, žengiantis arba stovi
                      prie eismo juostos krašto ir laukia
                    </li>
                    <li>
                      Keliuose su 1 juosta kiekviena kryptimi – praleisti
                      pėstįjį įžengusį į BET KURIĄ eismo juostą
                    </li>
                    <li>
                      <strong>Papildomas atsargumas:</strong> tamsiu metu,
                      blogai matant, kai perėja nematoma – įsitikinti, kad
                      pėsčiųjų nėra
                    </li>
                  </ul>
                </div>

                <div className="border-l-4 border-error pl-4">
                  <h3 className="font-semibold text-error">
                    31. Sustojusi/sulėtinusi TP prieš perėją 🚗
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Jei ta pačia kryptimi prieš perėją sustojo arba sulėtino TP
                    – privalai sustoti (ar sulėtinti) ir pradėti važiuoti tik
                    įsitikinęs, kad perėjoje nėra pėsčiojo.
                  </p>
                </div>

                <div className="border-l-4 border-error pl-4">
                  <h3 className="font-semibold text-error">
                    32. Draudimas įvažiuoti į perėją ⛔
                  </h3>
                  <p className="text-sm text-base-content/80">
                    <strong>Draudžiama įvažiuoti į perėją:</strong>
                  </p>
                  <ul className="text-sm text-base-content/80 list-disc list-inside space-y-1">
                    <li>Kol pėstieji neišėjo iš tavo užimamos eismo juostos</li>
                    <li>
                      Jei už perėjos yra kliūtis/grūstis ir tektų sustoti
                      perėjoje
                    </li>
                  </ul>
                </div>

                <div className="border-l-4 border-warning pl-4">
                  <h3 className="font-semibold text-warning">
                    34. Mokyklinis autobusas/vaikų vežimas 🚌
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Artėdamas prie sustojusios TP su vaikų ženklais ir avarine
                    signalizacija arba mokyklinio autobuso su oranžinėmis
                    mirksinčiomis šviesomis – sulėtinti, prireikus sustoti,
                    praleisti vaikus ir lydinčius asmenis.
                  </p>
                </div>

                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-primary">
                    35. Asmenys su negalia ♿
                  </h3>
                  <p className="text-sm text-base-content/80">
                    <strong>VISUR</strong> (net ne pėsčiųjų perėjoje) praleisti:
                  </p>
                  <ul className="text-sm text-base-content/80 list-disc list-inside space-y-1">
                    <li>Asmenį su balta lazdele (regos negalia)</li>
                    <li>Asmenį neįgaliojo vežimėlyje</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* 6. Pėsčiųjų pareigos 36-48 p. */}
          <div className="collapse collapse-arrow bg-base-100 shadow-lg">
            <input type="checkbox" />
            <div className="collapse-title text-xl font-bold flex items-center gap-3">
              <span>VI. Pėsčiųjų pareigos</span>
              <span className="badge badge-primary badge-md">36-48 p.</span>
            </div>
            <div className="collapse-content">
              <div className="space-y-4 pt-4">
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-primary">
                    36. Kur judėti pėstiesiems 🚶‍♂️
                  </h3>
                  <p className="text-sm text-base-content/80">
                    <strong>Pirmenybė:</strong> šaligatvis → pėsčiųjų takas →
                    pėsčiųjų ir dviračių takas (pėstiesiems skirta pusė) →
                    kelkraštis. Jei nieko nėra – viena eilė važiuojamosios
                    dalies pakraščiu.
                  </p>
                </div>

                <div className="border-l-4 border-warning pl-4">
                  <h3 className="font-semibold text-warning">
                    37. Judėjimo kryptis kelkraščiu ⚠️
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Kelkraščiu arba važiuojamosios dalies pakraščiu judantys
                    pėstieji (taip pat riedučiais, riedlente, paspirtuku)
                    privalo judėti <strong>PRIEŠ</strong> transporto priemonių
                    kryptį.
                  </p>
                </div>

                <div className="border-l-4 border-secondary pl-4">
                  <h3 className="font-semibold text-secondary">
                    38. Vežimėliai ir dviračių vedimas 🚲
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Asmenys su neįgaliojo vežimėliu, vedantys motociklą, mopedą,
                    dviratį, motorinį dviratį, elektrinę mikrojudumo priemonę,
                    traukiantys rogutes ar vežimėlį – judėti{" "}
                    <strong>viena eile</strong> ir{" "}
                    <strong>transporto judėjimo kryptimi</strong>.
                  </p>
                </div>

                <div className="border-l-4 border-accent pl-4">
                  <h3 className="font-semibold text-accent">
                    39. Organizuota pėsčiųjų grupė (suaugę)
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Važiuojamąja dalimi: ne daugiau 4 eilės, dešiniuoju kraštu,
                    transporto judėjimo kryptimi. Priekyje ir gale iš kairės –
                    lydintys asmenys su ryškiaspalvėmis liemenėmis.{" "}
                    <strong>Draudžiama:</strong> tamsiu metu ar blogai matant.
                  </p>
                </div>

                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-primary">
                    40. Organizuota grupė su vaikais iki 16m. 👶
                  </h3>
                  <p className="text-sm text-base-content/80">
                    <strong>Tik:</strong> šaligatviu, pėsčiųjų taku ar
                    kelkraščiu. <strong>Ne daugiau 2 eilių</strong>, prieš TP
                    kryptį. Tik šviesiuoju metu, kai matoma gerai. Lydintys
                    asmenys (ne mažiau 2) – priekyje ir gale su ryškiaspalvėmis
                    liemenėmis.
                  </p>
                </div>

                <div className="border-l-4 border-warning pl-4">
                  <h3 className="font-semibold text-warning">
                    41. Atšvaitai ir žibintai tamsiu metu 💡
                  </h3>
                  <p className="text-sm text-base-content/80">
                    <strong>Privalomai:</strong> judant/stovint neapšviestu
                    kelkraščiu ar važiuojamosios dalies pakraščiu tamsiu metu ar
                    blogai matant – turėti šviečiantį žibintą ARBA vilkėti
                    ryškiaspalvę liemenę ARBA atšvaitą. Vežimėlis platesnis 1m –
                    su atšvaitais (baltas priekyje, raudonas gale).
                  </p>
                </div>

                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-primary">
                    42. Perėjimas į kitą pusę 🚦
                  </h3>
                  <p className="text-sm text-base-content/80">
                    <strong>Tik:</strong> pėsčiųjų perėjomis (įskaitant
                    požemines/virš kelio) arba sankryžose pagal šaligatvių
                    liniją. Kai jų nėra matomumo zonoje – stačiu kampu gerai
                    apžvelgiamose vietose, įsitikinus, kad saugu. Neperžengti
                    perėjos ribų.
                  </p>
                </div>

                <div className="border-l-4 border-secondary pl-4">
                  <h3 className="font-semibold text-secondary">
                    43. Reguliuojamose vietose
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Vadovautis šviesoforais su pėsčiųjų simboliu, o jei jų nėra
                    – transporto šviesoforų signalais.
                  </p>
                </div>

                <div className="border-l-4 border-warning pl-4">
                  <h3 className="font-semibold text-warning">
                    44. Įžengimas į važiuojamąją dalį ⚠️
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Įvertinti atstumą iki artėjančių TP ir jų greitį,
                    įsitikinti, kad saugu. <strong>Draudžiama:</strong> naudotis
                    telefonu ar kitais veiksmais, kurie atitrauktų dėmesį nuo
                    aplinkos stebėjimo.
                  </p>
                </div>

                <div className="border-l-4 border-error pl-4">
                  <h3 className="font-semibold text-error">
                    45. Važiuojamojoje dalyje ⛔
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Neužsibūti ir nestoviniuoti. Nespėjus pereiti – sustoti
                    saugumo salelėje arba ant linijos, skiriančios srautus.
                    Tęsti tik įsitikinus, kad saugu.
                  </p>
                </div>

                <div className="border-l-4 border-warning pl-4">
                  <h3 className="font-semibold text-warning">
                    46. Geltonas signalas 🟡
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Užsidegus geltonam šviesoforo signalui ar reguliuotojui
                    pakėlus ranką – baigti pereiti arba sustoti saugumo
                    salelėje.
                  </p>
                </div>

                <div className="border-l-4 border-error pl-4">
                  <h3 className="font-semibold text-error">
                    47. Specialiosios TP 🚑🚒
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Artėjant specialiajai TP su mėlynais/raudonais švyturėliais
                    ir garso signalais – nepradėti eiti per važiuojamąją dalį, o
                    esantiems joje – nedelsdami pasitraukti.
                  </p>
                </div>

                <div className="border-l-4 border-error pl-4">
                  <h3 className="font-semibold text-error">
                    48. Pėstiesiems DRAUDŽIAMA ⛔
                  </h3>
                  <ul className="text-sm text-base-content/80 list-disc list-inside space-y-1">
                    <li>
                      Pereiti per atitvaras; gyvenvietėse – per skiriamąją
                      juostą (išskyrus perėjas ir sankryžas)
                    </li>
                    <li>Judėti automagistrale ar greitkeliu</li>
                    <li>Judėti skiriamąja juosta ar greta jos pakraščiu</li>
                    <li>
                      Išeiti iš už stovinčios TP/kliūties neįsitikinus, kad nėra
                      artėjančių TP
                    </li>
                    <li>
                      Judėti dviračių takais/juostomis (išskyrus perėjimą ir kai
                      netrukdoma)
                    </li>
                    <li>Pasišalinti iš eismo įvykio vietos</li>
                    <li>
                      Važiuoti riedučiais/riedlente/paspirtuku važiuojamąja
                      dalimi (išskyrus gyvenamąją zoną)
                    </li>
                    <li>Judėti dviračių pervažomis</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* 7. Keleivių pareigos 49-54 p. */}
          <div className="collapse collapse-arrow bg-base-100 shadow-lg">
            <input type="checkbox" />
            <div className="collapse-title text-xl font-bold flex items-center gap-3">
              <span>VII. Keleivių pareigos</span>
              <span className="badge badge-primary badge-md">49-54 p.</span>
            </div>
            <div className="collapse-content">
              <div className="space-y-4 pt-4">
                <div className="border-l-4 border-warning pl-4">
                  <h3 className="font-semibold text-warning">
                    49. Maršrutinio transporto stotelė 🚌
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Eismo dalyviai privalo laikytis visų būtinų atsargumo
                    priemonių, kai maršrutinis transportas atvyksta į stotelę.
                  </p>
                </div>

                <div className="border-l-4 border-error pl-4">
                  <h3 className="font-semibold text-error">
                    50. Įlipimas/išlipimas ⛔
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Keleiviams leidžiama įlipti arba išlipti{" "}
                    <strong>TIK tada, kai TP visiškai sustoja</strong>.
                  </p>
                </div>

                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-primary">
                    51. Policijos tikrinimas 👮
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Jei tikrinantis pareigūnas sustabdo TP – keleiviams
                    leidžiama išlipti <strong>tik jam leidus</strong>.
                  </p>
                </div>

                <div className="border-l-4 border-warning pl-4">
                  <h3 className="font-semibold text-warning">
                    52. Įlipimas iš važiuojamosios dalies pusės ⚠️
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Leidžiama įlipti/išlipti iš važiuojamosios dalies pusės{" "}
                    <strong>TIK jei:</strong>
                  </p>
                  <ul className="text-sm text-base-content/80 list-disc list-inside space-y-1">
                    <li>
                      Neįmanoma tai padaryti iš šaligatvio/kelkraščio pusės
                    </li>
                    <li>Tai saugu</li>
                    <li>Netrukdys kitiems eismo dalyviams</li>
                  </ul>
                </div>

                <div className="border-l-4 border-error pl-4">
                  <h3 className="font-semibold text-error">
                    53. Vairuotojo blaškimas ⛔
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Keleiviams <strong>DRAUDŽIAMA</strong> blaškyti vairuotojo
                    dėmesį ir trukdyti jam vairuoti transporto priemonę.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 8. Reikalavimai dviračių vairuotojams 55-66 p. */}
          <div className="collapse collapse-arrow bg-base-100 shadow-lg">
            <input type="checkbox" />
            <div className="collapse-title text-xl font-bold flex items-center gap-3">
              <span>VIII. Reikalavimai dviračių vairuotojams</span>
              <span className="badge badge-primary badge-md">55-66 p.</span>
            </div>
            <div className="collapse-content">
              <div className="space-y-4 pt-4">
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-primary">
                    55. Amžiaus reikalavimai 👶
                  </h3>
                  <p className="text-sm text-base-content/80">
                    <strong>Važiuojamąja dalimi:</strong>
                  </p>
                  <ul className="text-sm text-base-content/80 list-disc list-inside space-y-1">
                    <li>Nuo 14 metų – leidžiama</li>
                    <li>
                      Nuo 12 metų – jei išklausė mokymo kursą ir turi mokyklos
                      pažymėjimą
                    </li>
                    <li>Nuo 8 metų – su suaugusiojo priežiūra</li>
                    <li>
                      <strong>Gyvenamojoje zonoje</strong> – amžius neribojamas
                    </li>
                  </ul>
                </div>

                <div className="border-l-4 border-warning pl-4">
                  <h3 className="font-semibold text-warning">
                    56. Dviračio įranga ir saugumas 🔦
                  </h3>
                  <p className="text-sm text-base-content/80 mb-2">
                    <strong>Privaloma turėti:</strong>
                  </p>
                  <ul className="text-sm text-base-content/80 list-disc list-inside space-y-1">
                    <li>Tvarkingą stabdį ir garso signalą</li>
                    <li>
                      Atšvaitai: gale – raudonas, iš šonų (ant stipinų) –
                      oranžiniai
                    </li>
                    <li>
                      <strong>Važiuojamąja dalimi:</strong> ryškiaspalvė liemenė
                      ARBA baltas žibintas priekyje + raudonas gale
                    </li>
                    <li>
                      <strong>Tamsiu metu/blogai matant:</strong> baltas
                      žibintas priekyje + raudonas gale + ryškiaspalvė liemenė
                    </li>
                    <li>
                      <strong>Šalmas:</strong> iki 18 metų – PRIVALOMAS, virš 18
                      metų – rekomenduojamas
                    </li>
                  </ul>
                </div>

                <div className="border-l-4 border-secondary pl-4">
                  <h3 className="font-semibold text-secondary">
                    57. Kur važiuoti dviračiu 🚴
                  </h3>
                  <p className="text-sm text-base-content/80 mb-2">
                    <strong>Pirmenybė:</strong>
                  </p>
                  <ul className="text-sm text-base-content/80 list-disc list-inside space-y-1">
                    <li>Dviračių takai, pėsčiųjų ir dviračių takai</li>
                    <li>Dviračių juostos</li>
                    <li>Tinkamas kelkraštis (su asfalto/betono danga)</li>
                    <li>
                      <strong>Kai nieko nėra:</strong> šaligatvis ARBA viena
                      eile važiuojamosios dalies dešiniuoju kraštu
                    </li>
                    <li>
                      Važiuojant kelkraščiu/taku/šaligatviu – duoti kelią
                      pėstiesiems, pro pat pėstįjį – 3-7 km/h greičiu
                    </li>
                  </ul>
                </div>

                <div className="border-l-4 border-accent pl-4">
                  <h3 className="font-semibold text-accent">
                    58. Sukimas į kairę 🔄
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Važiuojamąja dalimi, prireikus pasukti į kairę, apsisukti ar
                    pervažiuoti į kitą pusę –{" "}
                    <strong>rekomenduojama nulipti</strong> ir kirsti vedant
                    dviratį, jei eismo sąlygos to reikalauja.
                  </p>
                </div>

                <div className="border-l-4 border-warning pl-4">
                  <h3 className="font-semibold text-warning">
                    59. Važiuojamosios dalies kirtimas ⚠️
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Artėdamas prie vietos, kur reikia kirsti važiuojamąją dalį –{" "}
                    <strong>sumažinti greitį</strong> ir tęsti tik įsitikinus,
                    kad saugu.
                  </p>
                </div>

                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-primary">
                    60. Pirmenybė kertant važiuojamąją dalį
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Kai eismas nereguliuojamas ar nėra pirmumo ženklų –{" "}
                    <strong>praleisti važiuojančias TP</strong>. Išimtys: kai
                    kerta išvažiavimus iš šalutinių teritorijų, gyvenamosios
                    zonos, kiemo, stovėjimo aikštelės.
                  </p>
                </div>

                <div className="border-l-4 border-secondary pl-4">
                  <h3 className="font-semibold text-secondary">
                    62. Važiavimas dviračių taku/juosta
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Važiuoti <strong>kuo arčiau dešiniojo krašto</strong>. Jei
                    paženklintas dviračių eismui skirta dalis dviračio simboliu
                    – važiuoti tik ja.
                  </p>
                </div>

                <div className="border-l-4 border-accent pl-4">
                  <h3 className="font-semibold text-accent">
                    63. Šviesoforų signalai
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Paisyti šviesoforų su dviračio simboliu, o kai jų nėra –
                    transporto šviesoforų signalų.
                  </p>
                </div>

                <div className="border-l-4 border-error pl-4">
                  <h3 className="font-semibold text-error">
                    64. Dviratininkams DRAUDŽIAMA ⛔
                  </h3>
                  <ul className="text-sm text-base-content/80 list-disc list-inside space-y-1">
                    <li>
                      Važiuoti važiuojamąja dalimi (išskyrus nustatytus atvejus)
                    </li>
                    <li>Važiuoti automagistralėmis ir greitkeliais</li>
                    <li>Važiuoti nelaikant bent viena ranka vairo</li>
                    <li>Vežti keleivius, jei nėra specialių sėdėjimo vietų</li>
                    <li>
                      Vežti/vilkti/stumti krovinius, kurie trukdo vairuoti ar
                      kelia pavojų
                    </li>
                    <li>Būti velkamiems kitų TP</li>
                    <li>Vilkti kitas TP (išskyrus tam skirtas priekabas)</li>
                    <li>Važiuoti įsikibus į kitas TP</li>
                    <li>
                      Kirsti važiuojamąją dalį važiuojant pėsčiųjų perėjomis
                    </li>
                  </ul>
                </div>

                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-primary">
                    65. Organizuota dviratininkų grupė
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Organizuota dviratininkų grupė gali važiuoti važiuojamąja
                    dalimi.
                  </p>
                </div>

                <div className="border-l-4 border-secondary pl-4">
                  <h3 className="font-semibold text-secondary">
                    66. Motoriniai dviračiai 🏍️
                  </h3>
                  <p className="text-sm text-base-content/80">
                    Visi reikalavimai dviračių vairuotojams, kelio ženklai ir
                    ženklinimas taip pat privalomi motorinių dviračių
                    vairuotojams.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-base-content/60">
          <p className="text-sm">
            © {new Date().getFullYear()} KET Gidas. Informacija skirta
            orientaciniam tikslui.
          </p>
        </div>
      </div>
    </main>
  );
}
