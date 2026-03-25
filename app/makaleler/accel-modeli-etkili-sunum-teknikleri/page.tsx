import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { BlogLayout } from '@/components/blog/blog-layout'
import { CommentSection } from '@/components/blog/comment-section'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'ACCEL Modeli ile "Etkili Sunum Teknikleri" İçin 6 Başucu Notu | Erkan Demirel',
  description: 'İyi bir sunum çok sayıda değişkene bağlıdır. Sunum sürekli olarak geliştirebileceğiniz ve kendi tarzınızı oluşturabileceğiniz bir süreçtir.',
}

export default function ACCELModeliPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <BlogLayout
          title='ACCEL Modeli ile "Etkili Sunum Teknikleri" İçin 6 Başucu Notu'
          date="Mayıs 31, 2020"
          tags={["etkili sunum", "konuşma", "ppt", "sunum teknikleri", "tof"]}
        >
          <p className="text-lg leading-relaxed mb-8">
            İyi bir sunum çok sayıda değişkene bağlıdır. Sunum sürekli olarak geliştirebileceğiniz ve kendi tarzınızı oluşturabileceğiniz bir süreçtir. Etkili bir sunumun kilit noktaları:
          </p>

          <h2>1. HAZIRLIK</h2>
          <ul>
            <li><strong>Fiziksel – Zihinsel Hazırlık</strong></li>
          </ul>
          <ul>
            <li>Sunumunuzun mutlaka bir mesajı olmalı. Öncellkle ana mesajınıza sonra bu mesajı destekleyecek diğer mesajları bulun.</li>
            <li>Kendinize şu soruyu sorun: "Neden beni dinlesinler ki?"</li>
            <li>Dinleyenin kapınızdan mesajı vermek olan sizsiniz. PowerPoint veya yazı tahtası değil. Sunum araçları sizin etkiliğinizi artırmak ve sizin amacınıza hizmet etmek için oradalar. Sunumunuzu bilgisayar başında hazırlamak yerine en yaratıcı olduğunuz yere gidin hazırlayın. Örneğin açık havaya çıkın, bir kahve alın, rahatlayın ve ana mesajınızı bulun. Sunumunuz için bir hikaye oluşturun ve güzel bir şekle oturtun. Akışınızdan emin olduktan sonra slaytları oluşturmaya başlayın.</li>
            <li>Eğer vaktiniz varsa iyi sunucuların sunumlarını izleyin. Saline kullanışlarına, vücut dillerine ve yüz mimiklerine bakın.</li>
          </ul>

          <h3>Kime Sunum Yapıyorum</h3>
          <ul>
            <li>Katılımcılarınızı mümkün olduğunca analiz edin. Amacınız her ne olursa olsun bu amaca ulaşmak için üzerine bir etki yaratmak istediğiniz kişiler onlar.</li>
            <li>Kimler katılacak,</li>
            <li>Hangi neden ile katılıyorlar,</li>
            <li>Kendi istekleri ile mi katılıyorlar</li>
            <li>Zorunluluk olarak mı katılıyorlar</li>
            <li>Nelerden bahsetmemi daha etkili olur?</li>
            <li>En önemlisi sizden ne beklerler ve ne kadınına açıklar?</li>
            <li>Neden Buradalar?</li>
          </ul>

          <h2>2. ÖZ YÖNETİMİM</h2>
          <ul>
            <li><strong>Eğitim Sunumu Heyecanı</strong></li>
            <li>Nefes – 3+6; 3 Sn'de nefes alın 6 Sn'de verin</li>
          </ul>
          <ul>
            <li>Her sunum ilk sunumdur, ilk sunum heyecanınızı koruyun</li>
            <li>Kaleci ve büyük hatalardan kaçının ama küçük hatalardan korkmayın</li>
            <li>Hatasız olmaya çalışmayın</li>
            <li>Antisempatik bir dinleyene Sunucu'da ter döker; antrenmanlardan öğrenmeyin, heyecanınızı ancak antrenmanla önleyebilirsiniz</li>
          </ul>

          <h2>3. KURGU – SUNUM</h2>
          <ul>
            <li><strong>Etkili Giriş AG</strong></li>
          </ul>
          <ul>
            <li>Etkili bir giriş için bu sunumdan kişisel ve iş faydalarını anlatın</li>
            <li>Ana Fikir</li>
            <li>Sunumunuzun ana fikri sunum sonunda katılımcıların akılda klanmasını istediğiniz şeydir.</li>
            <li><strong>Ne Anlatacağım – Nasıl Anlatacağım</strong></li>
          </ul>
          <ul>
            <li>Sunum yapan kişiler genelde ne anlatacağına odaklanıken sunumu bilgi paylaşmandan ayıran ana özelliğin nasıl anlatacağına odaklanmayı kaçırmaktadır. Nasıl anlatacağının önermesini ve kendinizi bu alanda geliştirin: Beden dili, Tonlama, Kelimeler (Mehrabian Teorisi)</li>
            <li><strong>Interaktif – DeBreif</strong></li>
          </ul>
          <ul>
            <li>Sunumunuz sadece sizin anlatmanızda geçmemeli (Protokol sunumları hariç!= Protokol sunumları için bizmile irtibata geçiniz)</li>
            <li>Dahil etmek hem anlaşılabilirliği artırırken hem de katılımcılarınızın öğrenmesine neden olacaktır (Öğrenme: Keyif almak psikolojik olarak öğrenmeyi güçlendiren bir yoldur)</li>
            <li><strong>Son Mesajım</strong></li>
          </ul>
          <ul>
            <li>Öncelikle sunumsuz hedefiniz belirleyin. Her sunumun bir hedefi olmalıdır. Amacınız iyi bir satış yapmak mı, katılımcıları ikna etmek mi yada sadece bir tanıtım mı? Sunumunuzun bir hedefi yoksa karşınızdaki insanların anlamsızı beklerleyemezsiniz.</li>
            <li>Toplamı yapılacak platform veya odasının yapısı;</li>
            <li>Toplantının nasıl</li>
            <li>Kullanılacak sunum araçları</li>
          </ul>

          <h2>4. METOT</h2>
          <ul>
            <li><strong>3 NE Tekniği</strong></li>
          </ul>
          <ul>
            <li>Sunumlarda birden fazla başlık varsa veya 3 dakikadan uzun bir sunum yapıyorsanız, sunumunuzda akılda kalıcılığı artırabilmek için mutlaka 3NE Tekniğini kullanmalısınız.</li>
            <li><strong>Ne Anlatacağını Anlat</strong></li>
            <li>Ön özet anlatacaklarınızın kalırmaslar için faydalarını yani bu anlatımın onlar için ne yapacağını anlat</li>
            <li>Anlat</li>
            <li>Keyifle Sunumunu yap</li>
            <li><strong>Ne Anlattığını Anlat</strong></li>
            <li>Son Özet. Başta olduğu gibi bu bilgisi nerede ve nasıl kullanacaklarını özetle</li>
          </ul>

          <h2>5. SİSTEM KULLANIMI (Geleneksel Sunum veya Sanal Sunum)</h2>
          <h3>Teknik ve Taktiksel Yaklaşım</h3>
          <ul>
            <li>Geleneksel sunum yapıyorsanız platform kullanımını öğrenmeli ve pratik etmelisiniz</li>
            <li>Doğru yerde durun</li>
            <li>Tüm katılımcılarla kesadüfi olarak göz teması kurun, kimseyi atlamayın özellikle kenarda kalanlar ?</li>
            <li>Elinizde bir kalem yada sunum kumadası olsun, psikolojik olarak bir dayanak bulmak yada tutunmak kendinizi iyi hissettirecektir ?</li>
          </ul>
          <ul>
            <li><strong>Sanal Alanda Sunum Yapıyorsanız</strong></li>
            <li>ADOBE CONNECT-ZOOM-TEAMS gibi platformlar kullanıyorsanız aksaklıklar olmaması için platformu teknik olarak öğrenin yada teknik bir yardımcınız olsun</li>
          </ul>

          <h2>6. ETKİLEME</h2>
          <ul>
            <li><strong>Mimikler ve Eller</strong></li>
            <li>Tonlama Taktikleri</li>
            <li>Duraklar</li>
            <li>Göz Teması</li>
          </ul>
          <ul>
            <li>Bu sizin sahneniz. Kuralları siz koyuyorsunuz unutmayın. Otuına düzenini ayarlayın, sunuma ne zaman ara vereceğinizi belirleyin. İşleri elinize alın. Siz sunumun dokimdi alana aittir. Sadece konuşkan bir alan yaratmadığınız için daha etkili olmayı bilmelisiniz.</li>
            <li>Her şey doğal görünmeli. Ve ancak ailan her şey, sizin doğal görünmenizi yapacaktır. Her şey doğal görünmesine kadar tekrar edin. Sadece kendi hazırladığınız veya detaylı bildiğiniz konulardır anlatabilirsiniz etkili anlatımı ancak pratik ve antrenmanlar deneyimleyebilirsiniz.</li>
            <li>Kaç slayt hazırladığınız, hatta hazırladığınız önemli değil. Ne kadar çamile kırdığınız da önemli değil. Mesajınızı tani ve net aktaracağınız en doğru yolu seçin.</li>
            <li>Daha önceki sunumlarda yaptığınız düşündüğünüz hatalar geçmişte kaldı ve kimse sonrasında sizi sunum hatasıyla ile hatırlamayacaktır. Kendinize güvenin ve bunu gösterin. Bu sizin sunumunuz.</li>
          </ul>
          <p>
            Her sunum sonrası gerçekçi bir öz değerlendirme yapın ,mutlaka çıkarttabilecek bir ders vardır . Sizde çıkarın. Mümkün ise kendinizi kaydedin ve ders varde. Katlımcılardan bu konuda ehil kişiler taplafdalarında alın.
          </p>
          <p><em>Başarılı sunucular böyle yapar: Denemeden öğrenmezsin, başarılı sunumlar dileğimle</em></p>

          <p className="text-sm text-muted-foreground mt-8">
            Kaynak: TMI Suruç Teknikleri, TackTMI Library Internal Development Publications 2020
          </p>

          <h3 className="mt-12">ACCEL Modeli açıklaması</h3>
          <p>
            <a href="https://erkandemirel.com.tr/egitimciler-icin-sanal-alanda-egitim-teknikleri/" className="text-primary hover:underline">
              https://erkandemirel.com.tr/egitimciler-icin-sanal-alanda-egitim-teknikleri/
            </a>
          </p>
        </BlogLayout>
        <CommentSection comments={[]} />
      </main>
      <SiteFooter />
    </>
  )
}
