import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { BlogLayout } from '@/components/blog/blog-layout'
import { CommentSection } from '@/components/blog/comment-section'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Bugün Çok Önem Kazanan "Müşteri Deneyimi"ni Uygulamak İçin 10 TackTICKS | Erkan Demirel',
  description: 'Günümüzde tüm dünyada sektöründe lider kuruluşlar, "Mükemmel Müşteri Hizmeti"ne odaklanmak artık bir hiyen faktör.',
}

const comments = [
  {
    id: '1',
    author: 'bilgi',
    date: 'Aralık 12, 2023 at 6:00 pm',
    content: 'verdiğiniz detaylı bilgilerden ötürü çok teşekkür ederim',
  },
  {
    id: '2',
    author: 'yiskit',
    date: 'Aralık 10, 2023 at 6:39 pm',
    content: 'verdiğiniz bilgilerden dolayı teşekkür ederim',
  },
  {
    id: '3',
    author: 'Takipçi Hilesi',
    date: 'Aralık 13, 2023 at 7:10 pm',
    content: 'Detaylı bir makale olmuş kaleninize sağlık',
  },
  {
    id: '4',
    author: 'saatler',
    date: 'Aralık 12, 2023 at 7:36 pm',
    content: 'detaylı bilgilendirme için teşekkür ederim',
  },
  {
    id: '5',
    author: 'bilgi',
    date: 'Aralık 11, 2023 at 9:25 pm',
    content: 'detaylı bir bilgilendirme olmuş fayda gördüm teşekkür ederim',
  },
]

export default function MusteriDeneyimiPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <BlogLayout
          title='Bugün Çok Önem Kazanan "Müşteri Deneyimi"ni Uygulamak İçin 10 TackTICKS'
          date="Mayıs 31, 2020"
          tags={["crm", "covid19", "cx", "mdv", "müşteri deneyimi yönetimi", "müşteri planlama", "pandemi", "satış"]}
        >
          <p className="text-lg leading-relaxed mb-8">
            Günümüzde tüm dünyada sektöründe lider kuruluşlar, "Mükemmel Müşteri Hizmeti"ne odaklanmak artık bir hiyen faktör (farzjedilmesi hiyen teorisi) olduğunu ve çeşitli durumlarda bu yetkinliğin onanı eklediği gerçeğini farklılaşmamızın üstüne sistemle durumlarıdır. Bu nedeniyle, müşteri ihtiyaçları, marka ve onun sunduğu ürün ve hizmetler ile paralel yürütmek, batı için "Müşteri Deneyimi" yaklaşımı strateji, bir zorunluluk olarak korşımıza çıkmaktadır.
          </p>
          <p>
            Dünya her gün hatta çok daha belirizi bir ekonomik koşuklara doğru ilerlerken, müşteri deneyimine odaklanmak ve bunu yarının yapmasın pahali ve kila bir harcama olduğu düşünülebilir. Ama gelirı olstermize bir daha gözden geçirelim. Müşteri deneyimine odaklanmak, en azından aşağıdakilerin bir tanesini kurumuza kazandırmaz mı?
          </p>
          <ul>
            <li>Artan müşteri sadakati ve bu yolla müşteri başına daha fazla kazanç;</li>
            <li>Personel bağlılığı ve kalitesinde yaydan artışla yükselerin kişisel verimlilik,</li>
            <li>Müşteriden değer verebilmenin odağında yoluyla hatalı süreçleri yolertirmek ve bu yolla artan organizasyonel verimlilik.</li>
          </ul>
          <p>
            Fakat hemen uygulama, bunlar kolay kazanımlar olmayabilir. Bu kazanımları elde etmek için çalışmız yolda size yardımcı olmak için 10 maddelik bir kontrol listesi hazırladık. Eğer aşağıdaki sorulara olumlu yanıt verebiliyorsanız, bir adım atmanızın vakti gelmiş demektir. Orada daha iyi-siz beliyor olacak.
          </p>
          <p>
            <a href="#" className="text-primary hover:underline">(TackTMI Müşteri Deneyimi Yönetme Çalıştıları: Hakkında Bilgi Almak İçin Bize Arayabilirsiniz)</a>
          </p>

          <h2>1. Kurumuzdaki "Müşteri Deneyiminiz" Sorunlu Bir Yönetim Var mı?</h2>
          <p>
            Kontrol listesinin en önemli maddesine başlayalık. Eğer organizasyonunuz içinde doğrudan müşteri deneyimi sorumluluğunu üstlenmip bir yöneticilik yoka, atlacak adımlar şafayileştiremeyecek ve yönetemeyeceksiniz. Bu pozisyonun mutlaka üst yönetime bağlantısı olmak.
          </p>

          <h2>2. Müşterilerin Kim Olduğunu (Olmadığını) Biliyor Musunuz?</h2>
          <p>
            Müşterilerin kim olduğu hakkında fikir edinmak olmayan kurumların sayısı bizi artık hayrete düşürmüyor. Sizden ürün ve hizmet satın alan kimidir müşteriye tanımlayorsunuz? Siz bino heyete değilsiniz!ya?nutta bazı durumlarda daha da önemliği; Kimi hedeflemiyorsunuz? Buli soruyu yanıtlayabildiğiniz durumda markanzın hedefesi daha eyet kadar/Tada etmesinın belirime ki hiçbir şey tahkatsız olslu görünlersiniz.
          </p>

          <h2>3. Tepe Yöneticilerinizin En Az %10'u Düzenli Olarak Müşterilerinizle İle Görüşüyor mu?</h2>
          <p>
            Burada kastedtiğimiz Şikayat Yönetimi gibi müşteri ile temas halde olan departman yöneticileri değildir. Onlar işini gereği zaten bunu yapmalıdırlar. Peki ya Finans Müdürünüz? Ya Bilgi Teknolojilerin sorunu yöneticimiz? Onlar da müşterilerinizle ile görüşüyor mu? Eğer etkileyim kurumıyorlarsa, nasıl olur da mişteriminiz fonksiyonel ve duygusal ihtiyaçlarını anlayabilir ve bunu odaklanmısına korılacağın çıabilitleri?
          </p>

          <h2>4. Finansal Metrikler İçeren Bir "Müşteri Deneyimi" Hedefiniz Var Mi?</h2>
          <p>
            Her ne kadar çoğulukla Müşteri Deneyimi kavramının duygusal yönü üzerine konuşuyor olsak da, bu madde konusunda arasıyoruz. Tami olarak hangi finansal hedefine ulaşmam aracılıgsınız? Örneğin bir projendeliğiniz, müşteri başına seport tutarını mı artırmak istiyorsunuz? Ya da hayvalılık pltfirma değirini mı artırıyorsunuz? Eğer sende ne kadar kişiler sağlamış planlamaşı ve buradan gelir artışların yazılmış belirsiz bir yatırım yapmaız cesaret edebilir mi?
          </p>

          <h2>5. Müşterilenizize Sundungunuz Hizmet Markanzın Vaadini Karşılıyor Mu? Nasıl Ölçüyorsunuz?</h2>
          <p>
            Organizasyonuz ölçüm ortaklarımız için markanzınızla hakkında konuştuğumuzda çoğunluyklu bunu çok öyuk bir kavrayın olarak gördüğünü/ifade edeliler. Acansa gereçete şubu ki, müşterinin deneyimleyliği hizmet markanzına vaadi ile paralel yürümyetse, en şetra markalaştırma stratejisi dahi bu müşteri deneyimini elinizdeki tetik yeleli olmuşuyoruz.
          </p>
          <p>
            <a href="#" className="text-primary hover:underline">(TackTMI Ölçümlenmesi ile Tanışın)</a>
          </p>

          <h2>6. Müşterilerinizin Kurumunuzla İle Temas Noktalarında Yaşadığı Fonksiyonel ve Duygusal Deneyimi Haritalıyor musunuz?</h2>
          <p>
            Başarılı organizasyonlar müşterilerinin kuruma temas ettiği noktalarda yaşadığı deneyimi fonksiyonel ve operasyonel olarak, güçlü ve gelişime açkın olara konus olduyrun çalımalara, hatta çürümüş kanlara anlatılın detaylı mekiyle bağlılık müşteril kirmak istiyorsunuz. Ancak mişterilipimizi duygusal deneyimin / yolculuğunu seyir nasıl? Bunun oldukça önemli bir konu olduğunu düşünürsönüz, fırsaf gereçek, fısad anladanen anmak mütseini yaşadığı duygsal deneyimini artındığınızda mükşalıyatları. Çoğulukla müştri sunlilarını temalağı duygusal deneyimi yalnizanalar. Bu noholdan haretekte mişeterimizin temsa noktakırında yapıldığıı yapıldığı yı da negati/i deneyimi edemezien bunsu yönetimi için etkilekmle kaynaklaraımı stlanetleyemiyiz.
          </p>

          <h2>7. Çalışan Deneyimini Ölçüyor Musunuz?</h2>
          <p>
            Müşteri deneyimini mükemmelleştirme yolunda en önemli yapıtaşlarından biri de, çalışanın kurum içinde yaşadığı deneyimi yönetmektir. Eğer çalışanının işe gelmek konusunda isteksiz, iş yerinde motivasyonuz düşük, işlerini doğru yapmak için gerekli bilgi, beceri ve araçlara sahip değilse, ortam galeyenienleri, müşterilere sunuları deneyim en iyi iritmalle "samimiyetsiz" olacaktır. En son çalışan deneyimini ne zaman haritaladınız?
          </p>
          <p>
            (Günümüzde çok önemli olan TackTMI KAYGI-dilemesine çalışan deneyimi ile tanışın)
          </p>

          <h2>8. Yaratıcı ve İnovatif Fikirler İçin Sektör Dışına Bakıyor Musunuz?</h2>
          <p>
            Üzülen organizaslar olan global bir IT firması, sektörlerde liderdi ve tüm benchmark çalışmalarında ve NPS gibi ölçümlemelerde açık ara için sıramümadedli. CEO bu tüm çalışanlara hitap ettiği bir konuşmasında rekametine bakıtı, çalışanlarına döndü ve şunu söyledi: "Evet, sektörümüzde bir numarayız, ama çeptin kremaasiş". Gerçekten de müşterileriniz size sadece rakiplerinizle karşılaştımak. Siz de kendiniz organizasyonunuz sadece rekabet kapışmelerizle karşılaşılmamasınızsınız.
          </p>

          <h2>9. Aşakları Yere Basan Bir Yenilikçilik Stratejiniz Ve Aksiyon Planınız Var Mı?</h2>
          <p>
            Bunun için dinleme odalarına koridorlarınız öner kuralları ne yazık ki yeteni olmaya. Zatan çoğunluykla bu önerilerin dahi uygulamaya konşılmadığını gözlemnedik. Yani filster yazılız, azalız... Cünkü iy kütürlgi bir süre sonra müşteri nazarında önemdi noktalar fark edemememize yol açıyor. Yenilikçilik ve yaratıclık günümüzde müşterilerle beraber yürütülacek "Deneyim Geliştirme Atölyerisi" ile desteklenmeli.
          </p>

          <h2>10. Müşteri Hizmet Konusundaki Net Hedefflerinizi Organizasyonuzdaki Herkes Tarafından Biliniyor Mu?</h2>
          <p>
            Kişileri motive eden şey hedefi yölten yıldızlarlarettir. Tüm organizasyonu kapsayaçak şekilde tasarlanmış birkaş Müşteri Deneyimi hedefinin tarflanma bunları gerçek şekilde tutularak kurum içinde dikkatle alınmasının sağlanması, Mükemmel Müşteri Hizmeti yolunda farkılılaşmaya gitmeği yolda en büyük desteklerinizden biri olacaktır.
          </p>

          <p className="mt-8">
            <strong>Erkan DEMİREL</strong><br />
            Uzman Eğitim Danışmanı<br />
            Müşteri Deneyimi Danışmanı
          </p>
          <p className="text-sm text-muted-foreground">
            Tack&TMI Türkiye<br />
            Kaynak: ; TackTMI Library Internal Development Publications 2020
          </p>
        </BlogLayout>
        <CommentSection comments={comments} />
      </main>
      <SiteFooter />
    </>
  )
}
