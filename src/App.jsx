import { useEffect, useMemo, useState } from "react";
import "./App.css";

const SITE_PASSWORD = "28102025";
const ACQUAINTANCE_DATE = "2021-01-20T00:00:00";
const ACQUAINTANCE_DATE_DISPLAY = "20-01-2021";
const ENGAGEMENT_DATE_DISPLAY = "28-10-2025";

function TypingText({ text, speed = 35, className = "" }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let index = 0;
    setDisplayed("");

    const interval = setInterval(() => {
      index += 1;
      setDisplayed(text.slice(0, index));
      if (index >= text.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return <p className={className}>{displayed}</p>;
}

export default function App() {
  const [enteredPassword, setEnteredPassword] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [error, setError] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);
  const [showLoader, setShowLoader] = useState(true);
  const [counter, setCounter] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  const content = useMemo(
    () => ({
      heroName: "دنيا مصطفى",
      heroSub: "كل سنة وانتي طيبة يا أجمل عيد ميلاد في الدنيا 🎂❤️",
      heroText:
        "النهارده مش يوم عادي أبدًا… النهارده عيد ميلاد أجمل وأحن وأرق بنت في الدنيا، دنيا مصطفى. كل سنة وانتي طيبة يا حبيبتي، ويا رب كل سنينك تبقى فرحة وضحكة وراحة ونجاح، ويا رب أفضل جنبك وأشوفك دايمًا أسعد واحدة في الدنيا ❤️",
      meetTitle: "أول مرة اتكلمنا ❤️",
      meetDate: ACQUAINTANCE_DATE_DISPLAY,
      timerTitle: "من أول ما عرفتك ❤️",
      timerText:
        "من يوم 20-01-2021 والدنيا بقت مختلفة وأحلى، وكل ثانية عدت من وقتها كانت بتأكدلي إن وجودك في حياتي أجمل حاجة حصلتلي يا دنيا ❤️",
      longMessage:
        "دنيا، انتي مش مجرد شخص في حياتي، انتي راحة قلبي، وفرحتي، وحاجة جميلة جدًا حصلتلي وغيّرت كل حاجة للأحلى. وجودك بيطمنني، وكلامك بيفرحني، وضحكتك بتخليني أنسى أي حاجة وحشة. وفي يوم عيد ميلادك أحب أقولك إنك غالية جدًا، وإنك تستحقي كل الحب والفرحة والدلال، وربنا يخليكي ليا ويفرح قلبك على طول يا أجمل دنيا في الدنيا ❤️",
      cuteText:
        "الموقع ده معمول مخصوص ليكي يا دنيا… عشان أقولك قد إيه انتي مميزة وغالية على قلبي 💖",
      footerText: "بحبك يا دنيا مصطفى ❤️🌷",
    }),
    []
  );

  const memoryCards = useMemo(
    () => [
      {
        id: 1,
        title: "أول كلام بينا يا دنيا",
        image: "/1.jpg",
        date: "20-01-2021",
        text: "من أول مرة اتكلمنا فيها، وأنا حسيت إنك شخص مختلف ومميز جدًا يا دنيا 💖",
      },
      {
        id: 2,
        title: "أجمل دنيا",
        image: "/2.jpg",
        date: "ذكرى جميلة",
        text: "إنتي أجمل وأحن وألطف حد ممكن يكون في الحياة، ووجودك لوحده راحة كبيرة لقلبي 💞",
      },
      {
        id: 3,
        title: "عيد ميلادك أحلى يوم",
        image: "/3.jpg",
        date: "عيد ميلاد سعيد 🎂",
        text: "النهارده عيد ميلادك، والنهارده الدنيا كلها منورة عشان أجمل بنت فيها عيد ميلادها يا دنيا ❤️",
      },
      {
        id: 4,
        title: "ضحكتك فرحة",
        image: "/4.jpg",
        date: "لحظة من قلبي",
        text: "ضحكتك بتعمل فرق كبير أوي، وبتخليني مبسوط ومطمن من قلبي يا حبيبتي 🌷",
      },
      {
        id: 5,
        title: "يوم الخطوبة",
        image: "/5.jpg",
        date: ENGAGEMENT_DATE_DISPLAY,
        text: "يوم 28-10-2025 كان من أجمل الأيام، يوم مميز جدًا اتكتب في قلبي قبل أي مكان تاني 💍❤️",
      },
      {
        id: 6,
        title: "حبيبتي دنيا",
        image: "/6.jpg",
        date: "ذكرى مميزة",
        text: "كل صورة ليكي عندي ليها إحساس مختلف وحب كبير، لأنك ببساطة أجمل حاجة في حياتي 💕",
      },
      {
        id: 7,
        title: "أجمل حكاية",
        image: "/7.jpg",
        date: "أجمل أيام",
        text: "حكايتنا من أجمل الحكايات اللي حصلتلي، وكل يوم فيها بيخليني أحبك أكتر يا دنيا ❤️",
      },
    ],
    []
  );

  const timelineItems = useMemo(
    () => [
      {
        title: "أول مرة اتكلمنا ❤️",
        date: ACQUAINTANCE_DATE_DISPLAY,
        text: "اليوم اللي بدأت فيه أجمل بداية وأحلى كلام بينا.",
      },
      {
        title: "أيام جميلة بينا",
        date: "من 2021 لحد النهارده",
        text: "ذكريات ومواقف وضحك وكلام جميل خلّى كل حاجة بينا مميزة.",
      },
      {
        title: "يوم الخطوبة 💍",
        date: ENGAGEMENT_DATE_DISPLAY,
        text: "يوم مميز جدًا، من أحلى الأيام اللي هتفضل محفورة في القلب.",
      },
      {
        title: "عيد ميلادك النهارده 🎂",
        date: "اليوم",
        text: "أحلى يوم لأنه اليوم اللي اتولدت فيه أجمل دنيا في الدنيا.",
      },
    ],
    []
  );

  const cuteFacts = useMemo(
    () => [
      { title: "اسم حبيبتي", value: "دنيا مصطفى" },
      { title: "أول مرة اتكلمنا", value: "20-01-2021" },
      { title: "تاريخ الخطوبة", value: "28-10-2025" },
      { title: "مستوى الحب", value: "∞" },
    ],
    []
  );

  const reasons = useMemo(
    () => ["ضحكتك", "حنانك", "طيبتك", "صوتك", "وجودك", "قلبك"],
    []
  );

  useEffect(() => {
    const timeout = setTimeout(() => setShowLoader(false), 2200);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const startDate = new Date(ACQUAINTANCE_DATE);

    const updateCounter = () => {
      const now = new Date().getTime();
      const start = startDate.getTime();
      const difference = now - start;

      if (difference <= 0) {
        setCounter({
          days: "00",
          hours: "00",
          minutes: "00",
          seconds: "00",
        });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) / (1000 * 60)
      );
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setCounter({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    };

    updateCounter();
    const interval = setInterval(updateCounter, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!isUnlocked) return;

    const audio = document.getElementById("loveAudio");
    if (!audio) return;

    const playAudio = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    };

    playAudio();
  }, [isUnlocked]);

  const handleUnlock = async (e) => {
    e.preventDefault();

    if (enteredPassword === SITE_PASSWORD) {
      setIsUnlocked(true);
      setError("");

      setTimeout(async () => {
        const audio = document.getElementById("loveAudio");
        if (!audio) return;
        try {
          await audio.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(false);
        }
      }, 250);
    } else {
      setError("الباسورد غلط يا أجمل دنيا ❤️");
    }
  };

  const toggleMusic = async () => {
    const audio = document.getElementById("loveAudio");
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  if (showLoader) {
    return (
      <div className="loader-page" dir="rtl">
        <div className="loader-hearts">
          <span>❤</span>
          <span>❤</span>
          <span>❤</span>
        </div>
        <div className="loader-circle"></div>
        <h1>جارِ تجهيز أجمل مفاجأة ليكي يا دنيا 🎂💖</h1>
      </div>
    );
  }

  if (!isUnlocked) {
    return (
      <div className="password-page" dir="rtl">
        <audio id="loveAudio" loop preload="auto">
          <source src="/love.mp3" type="audio/mpeg" />
        </audio>

        <div className="bg-orb orb-1"></div>
        <div className="bg-orb orb-2"></div>
        <div className="bg-orb orb-3"></div>

        <div className="floating-hearts" aria-hidden="true">
          <span>❤</span>
          <span>❤</span>
          <span>❤</span>
          <span>❤</span>
          <span>❤</span>
          <span>❤</span>
        </div>

        <div className="password-card glass">
          <div className="password-top-image">
            <img src="/profile.jpg" alt="دنيا مصطفى" />
            <div className="password-image-overlay"></div>
          </div>

          <div className="lock-icon">🔐</div>
          <div className="cute-badge">🎂 خاص بعيد ميلاد دنيا</div>

          <h1>اكتبي كلمة السر يا أجمل دنيا في الدنيا</h1>

          <p className="password-subtext">
            الموقع ده معمول مخصوص ليكي يا دنيا مصطفى، عشان أقولك كل سنة وانتي طيبة
            ويا رب دايمًا تكوني أسعد واحدة في الدنيا ❤️
          </p>

          <form onSubmit={handleUnlock} className="password-form">
            <input
              type="password"
              placeholder="اكتبي كلمة السر هنا يا دنيا"
              value={enteredPassword}
              onChange={(e) => setEnteredPassword(e.target.value)}
            />
            <button type="submit">دخول للموقع ❤️</button>
          </form>

          {error && <div className="error-text">{error}</div>}
        </div>
      </div>
    );
  }

  return (
    <div className="page" dir="rtl">
      <audio id="loveAudio" loop preload="auto">
        <source src="/love.mp3" type="audio/mpeg" />
      </audio>

      <div className="bg-orb orb-1"></div>
      <div className="bg-orb orb-2"></div>
      <div className="bg-orb orb-3"></div>

      <div className="floating-hearts" aria-hidden="true">
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
      </div>

      <main className="container">
        <section className="hero-banner glass">
          <div className="hero-banner-text">
            <span className="small-badge">🎂 Happy Birthday Dunia</span>
            <h1>
              {content.heroName}
              <span>{content.heroSub}</span>
            </h1>
            <TypingText text={content.cuteText} className="typing-line" />
            <p>{content.heroText}</p>

            <div className="top-actions">
              <button className="btn btn-primary" onClick={toggleMusic}>
                {isPlaying ? "إيقاف الأغنية" : "تشغيل الأغنية"}
              </button>

              <button
                className="btn btn-secondary"
                onClick={() =>
                  document
                    .getElementById("counterSection")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                انزلي تحت
              </button>
            </div>
          </div>

          <div className="hero-banner-image">
            <img src="/profile.jpg" alt="Dunia Mostafa" />
            <div className="hero-banner-overlay"></div>
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card glass">
            <strong>{counter.days}</strong>
            <span>يوم من أول كلام</span>
          </div>
          <div className="stat-card glass cute-counter-card">
            <div className="pulse-ring"></div>
            <strong>{counter.hours}</strong>
            <span>ساعة حب</span>
          </div>
          <div className="stat-card glass">
            <strong>{memoryCards.length}</strong>
            <span>ذكريات</span>
          </div>
          <div className="stat-card glass">
            <strong>∞</strong>
            <span>حب</span>
          </div>
        </section>

        <section className="cute-facts-grid">
          {cuteFacts.map((item, index) => (
            <div className="cute-fact-card glass" key={index}>
              <h4>{item.title}</h4>
              <strong>{item.value}</strong>
            </div>
          ))}
        </section>

        <section className="full-cover-section glass">
          <div className="full-cover-image">
            <img src="/profile.jpg" alt="Dunia" />
            <div className="full-cover-overlay"></div>
          </div>

          <div className="full-cover-content">
            <div className="scene-pill">{content.meetTitle}</div>
            <div className="scene-date">{content.meetDate}</div>
            <h2>{content.heroName}</h2>
            <h3>{content.heroSub}</h3>
            <p>{content.heroText}</p>
          </div>
        </section>

        <section className="huge-counter-section glass" id="counterSection">
          <span className="small-badge">⏳ عداد الحب</span>
          <h2>{content.timerTitle}</h2>
          <p>{content.timerText}</p>

          <div className="huge-counter-grid">
            <div className="huge-counter-box animated-counter">
              <strong>{counter.days}</strong>
              <span>يوم</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.hours}</strong>
              <span>ساعة</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.minutes}</strong>
              <span>دقيقة</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.seconds}</strong>
              <span>ثانية</span>
            </div>
          </div>

          <div className="music-mini-bar giant-music-bar">
            <div className="music-mini-left">
              <div className={`disc ${isPlaying ? "spin" : ""}`}>🎵</div>
              <div>
                <strong>أغنيتنا</strong>
                <small>هتشتغل لو المتصفح سمح</small>
              </div>
            </div>

            <button className="mini-play-btn" onClick={toggleMusic}>
              {isPlaying ? "Pause" : "Play"}
            </button>
          </div>
        </section>

        <section className="wide-message glass">
          <span className="small-badge">💌 رسالة ليكي</span>
          <h2>رسالة كبيرة لدنيا في يوم عيد ميلادها</h2>
          <p>{content.longMessage}</p>
        </section>

        <section className="love-columns">
          <div className="love-column-card glass">
            <h3>حاجات بحبها فيكي</h3>
            <ul>
              {reasons.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="love-column-card glass">
            <h3>أنا لما بكون معاكي</h3>
            <ul>
              <li>مرتاح</li>
              <li>مبسوط</li>
              <li>مطمّن</li>
              <li>فرحان</li>
              <li>بضحك من قلبي</li>
              <li>حياتي أحلى</li>
            </ul>
          </div>
        </section>

        <section className="timeline-section glass">
          <div className="section-head">
            <h3>Timeline الحكاية</h3>
            <p>ترتيب بسيط للحظات الأجمل بينا</p>
          </div>

          <div className="timeline-list">
            {timelineItems.map((item, index) => (
              <div className="timeline-item" key={index}>
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <small>{item.date}</small>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="reels-section glass">
          <div className="section-head slider-head">
            <div>
              <h3>الكروت المتحركة</h3>
              <p>7 صور مخصوص ليكي يا دنيا</p>
            </div>

            <div className="slider-buttons">
              <button
                className="slider-btn"
                onClick={() => {
                  const slider = document.getElementById("cardsSlider");
                  slider?.scrollBy({ left: 360, behavior: "smooth" });
                }}
              >
                ←
              </button>
              <button
                className="slider-btn"
                onClick={() => {
                  const slider = document.getElementById("cardsSlider");
                  slider?.scrollBy({ left: -360, behavior: "smooth" });
                }}
              >
                →
              </button>
            </div>
          </div>

          <div className="cards-slider" id="cardsSlider">
            {memoryCards.map((card, index) => (
              <button
                key={card.id}
                className="animated-text-card slider-card"
                onClick={() => setSelectedCard(card)}
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <div className="animated-card-image">
                  <img src={card.image} alt={card.title} />
                </div>

                <div className="animated-card-body">
                  <small>{card.date}</small>
                  <h4>{card.title}</h4>
                  <p>{card.text}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="big-quotes-section glass">
          <div className="quote-box">
            “كل سنة وانتي طيبة يا دنيا، ويا رب دايمًا تفضلي أجمل فرحة في حياتي 🎂💖”
          </div>
          <div className="quote-box">
            “من أول يوم اتكلمنا فيه وأنا حاسس إنك مختلفة ومميزة جدًا يا دنيا ❤️”
          </div>
          <div className="quote-box">
            “وجودك لوحده كفاية يخلّي الدنيا أحلى وأهدى وأجمل بكتير 💞”
          </div>
        </section>

        <section className="gallery-grid-section glass">
          <div className="section-head">
            <h3>جاليري الذكريات</h3>
            <p>صور أكتر بشكل أنضف وأوسع</p>
          </div>

          <div className="big-gallery-grid">
            {memoryCards.map((item) => (
              <button
                key={item.id}
                className="big-gallery-card"
                onClick={() => setSelectedCard(item)}
              >
                <img src={item.image} alt={item.title} />
                <div className="big-gallery-overlay">
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="extra-love-section glass">
          <div className="extra-love-card glass">
            <h3>وجودك نعمة</h3>
            <p>وجودك في حياتي فرحة وراحة وشيء جميل جدًا يا دنيا ❤️</p>
          </div>
          <div className="extra-love-card glass">
            <h3>قلبي مطمّن</h3>
            <p>لأنك فيه… ومفيش مكان لحد غيرك يا أجمل دنيا 💖</p>
          </div>
          <div className="extra-love-card glass">
            <h3>أحلى نصيب</h3>
            <p>إنتي من أحلى الحاجات اللي ربنا رزقني بيها يا دنيا 🌷</p>
          </div>
        </section>

        <section className="final-cute-section glass">
          <h2>وفي الآخر…</h2>
          <p>
            كل سنة وانتي طيبة يا دنيا مصطفى، ويا رب أفضل أشوفك مبسوطة وفرحانة
            وضحكتك منورة الدنيا كلها ❤️🎂
          </p>
        </section>

        <button
          className="back-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          ↑
        </button>
      </main>

      {selectedCard && (
        <div className="modal" onClick={() => setSelectedCard(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedCard(null)}>
              ×
            </button>

            <div className="modal-image">
              <img src={selectedCard.image} alt={selectedCard.title} />
            </div>

            <div className="modal-content">
              <span className="modal-chip">💌 ذكرى مختارة</span>
              <small>{selectedCard.date || "ذكرى جميلة"}</small>
              <h3>{selectedCard.title}</h3>
              <p>{selectedCard.text}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}