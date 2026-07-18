const { useState } = React;

const values = [
  {
    number: '01',
    title: 'Влияние',
    short: 'Менять то, что рядом',
    text: 'Замечать проблему, собирать факты, формулировать предложение и доводить инициативу до конкретного результата.',
    result: 'Понимание, как устроены реальные изменения',
  },
  {
    number: '02',
    title: 'Опыт',
    short: 'Учиться через практику',
    text: 'Пробовать общественные проекты, организацию событий, коммуникацию, публичные выступления и командную работу.',
    result: 'Навыки, проекты и опыт для портфолио',
  },
  {
    number: '03',
    title: 'Команда',
    short: 'Найти своих людей',
    text: 'Работать рядом с единомышленниками, организаторами, наставниками и людьми, которым тоже не всё равно.',
    result: 'Связи, поддержка и чувство принадлежности',
  },
];

const trajectory = [
  ['01', 'Знакомство', 'Посмотреть, задать вопросы и выбрать направление.'],
  ['02', 'Активист', 'Включиться в событие или небольшую практическую задачу.'],
  ['03', 'Организатор', 'Взять ответственность за часть проекта и собрать людей.'],
  ['04', 'Лидер', 'Запустить собственную инициативу и вести команду.'],
];

const activities = [
  ['Действуем', 'Обращения, общественные проверки и социальные инициативы — от найденной проблемы до ответа и повторного контроля.'],
  ['Развиваем', 'Экспертные встречи, реальные задачи и ответственность, которая помогает быстро нарастить практический опыт.'],
  ['Соединяем', 'Молодые люди, наставники, депутаты, предприниматели и общественные команды находят друг друга для совместных дел.'],
];

const opportunities = [
  ['Стажировки', 'Увидеть изнутри реальную политическую и общественную работу, попробовать себя в конкретных задачах.'],
  ['Свой проект', 'Предложить инициативу, собрать команду и пройти путь от идеи до первого результата.'],
  ['Федеральный уровень', 'Попасть в образовательные программы, конкурсы и проекты молодёжной сети в 85 регионах.'],
];

const recognition = [
  ['01', 'Служебные письма', 'Помогаем оформить официальное письмо для освобождения от учёбы или работы на время участия в согласованных мероприятиях.'],
  ['02', 'Сертификаты и признание', 'Активные участники получают сертификаты, поддержку команды и публичное признание своего вклада.'],
  ['03', 'Статус помощника депутата', 'Участники с сильными результатами могут получить статус помощника депутата и включиться в более ответственные задачи.'],
  ['04', 'Грамоты и благодарности', 'За отличную деятельность вручаем грамоты и благодарственные письма, подтверждающие реальный вклад в работу сообщества.'],
];

const people = [
  {
    name: 'Семён Колесников',
    role: 'Руководитель молодёжной организации',
    story: 'Проводит образовательные встречи и знакомит участников с парламентской и общественной работой.',
    image: './assets/semen.jpeg',
    href: 'https://krasnoyarsk.ldpr.ru/event/352807/',
  },
  {
    name: 'Степан Раткевич',
    role: 'Участник и молодёжный парламентарий',
    story: 'Добился освещения дороги во дворе: обратил внимание на проблему и довёл вопрос до решения.',
    image: './assets/stepan.png',
    href: 'https://krasnoyarsk.ldpr.ru/events/403596',
  },
  {
    name: 'Роман Еремеев',
    role: 'Предприниматель и приглашённый эксперт',
    story: 'Основатель производственной компании «СК-Полимеры» поделился с молодёжной командой практикой современного бизнеса.',
    image: './assets/business.jpg',
    href: 'https://krasnoyarsk.ldpr.ru/event/ot-90-kh-do-nashikh-dney-molodyezhka-ldpr-obsudila-s-deystvuyushchim-proizvodstvennikom-kak-menyaets/',
  },
];

const results = [
  ['57', 'Маркировки исправлены', 'После повторной проверки магазина «Эскадра».', 'https://krasnoyarsk.ldpr.ru/event/344752'],
  ['43', 'Товар снят с полок', 'Некачественный продукт убран в магазине «Пламя-81».', 'https://krasnoyarsk.ldpr.ru/event/277401'],
  ['28', 'Направления предложений', 'Сформулированы после встречи с действующим производственником.', 'https://krasnoyarsk.ldpr.ru/event/ot-90-kh-do-nashikh-dney-molodyezhka-ldpr-obsudila-s-deystvuyushchim-proizvodstvennikom-kak-menyaets/'],
  ['12', 'Дорога освещена', 'Участник сообщества добился решения проблемы во дворе.', 'https://krasnoyarsk.ldpr.ru/events/403596'],
];

const materials = [
  ['О сообществе', 'https://krasnoyarsk.ldpr.ru/services/molodezhnaya-organizatsiya/'],
  ['Все события', 'https://krasnoyarsk.ldpr.ru/events/'],
  ['Предложить идею', 'https://krasnoyarsk.ldpr.ru/treatment/'],
  ['ЛДПР.Старт', 'https://krasnoyarsk.ldpr.ru/services/kadrovyy-proekt-ldpr-start/'],
  ['Фонд свободной молодёжи', 'https://krasnoyarsk.ldpr.ru/services/fond-svobodnoy-molodezhi/'],
];

const projects = [
  {
    number: '01',
    name: 'Дозор',
    category: 'Общественный контроль',
    description: 'Проверки торговых точек, фиксация нарушений, повторный контроль и защита интересов покупателей.',
    forWhom: 'Для тех, кто хочет видеть быстрый и конкретный результат.',
    href: 'https://krasnoyarsk.ldpr.ru/event/277401',
    tone: 'violet',
  },
  {
    number: '02',
    name: 'ЛДПР.Старт',
    category: 'Траектория развития',
    description: 'Практика, стажировки и задачи для тех, кто хочет развивать лидерские и управленческие навыки.',
    forWhom: 'Для тех, кто хочет вырасти от участника до организатора.',
    href: 'https://krasnoyarsk.ldpr.ru/services/kadrovyy-proekt-ldpr-start/',
    tone: 'lime',
  },
  {
    number: '03',
    name: 'Фонд свободной молодёжи',
    category: 'Идея → проект',
    description: 'Поддержка социальных, образовательных, культурных и технологических молодёжных инициатив.',
    forWhom: 'Для тех, у кого уже есть идея и ей нужна опора для роста.',
    href: 'https://krasnoyarsk.ldpr.ru/services/fond-svobodnoy-molodyezhi/',
    tone: 'coral',
  },
];

const entryPaths = [
  {
    time: 'Максимум',
    title: 'Вступить в ядро команды',
    text: 'Заполни анкету, выбери направление и начни постоянную траекторию внутри сообщества.',
    href: 'https://krasnoyarsk.ldpr.ru/registration/',
  },
  {
    time: 'Средний',
    title: 'Записаться на ближайшее событие',
    text: 'Открой актуальную афишу, выбери очный или онлайн-формат и познакомься с командой в деле.',
    href: 'https://krasnoyarsk.ldpr.ru/events/',
  },
  {
    time: '15 минут',
    title: 'Помочь микро-действием',
    text: 'Возьми небольшую задачу: собрать факт, помочь с анонсом или структурировать обращение.',
    href: '#needs',
  },
];

const eventFormats = [
  { type: 'offline', format: 'ОЧНО', title: 'Встреча команды', date: 'Актуальная дата — в афише', text: 'Знакомство с направлениями и людьми в региональном отделении.' },
  { type: 'offline', format: 'ОЧНО', title: 'Общественный выход «Дозор»', date: 'Ближайший выход — после записи', text: 'Практика общественного контроля с командой проекта.' },
  { type: 'online', format: 'ОНЛАЙН', title: 'Разбор идеи или обращения', date: 'По предварительной записи', text: 'Короткая встреча, чтобы определить первый реалистичный шаг.' },
];

const openTasks = [
  ['15 мин', 'Собрать факт', 'Сделать фото, записать точный адрес и в двух предложениях описать проблему.', 'https://krasnoyarsk.ldpr.ru/treatment/'],
  ['30 мин', 'Помочь с анонсом', 'Подготовить короткий текст или поддержать публикацию ближайшего события.', 'https://krasnoyarsk.ldpr.ru/events/'],
  ['45 мин', 'Структурировать обращение', 'Собрать факты и превратить разрозненную историю в понятное описание задачи.', 'https://krasnoyarsk.ldpr.ru/treatment/'],
];

const quizRoles = [
  ['Замечать проблемы и искать факты', 'Исследователь', 'Тебе подойдут общественные проверки, сбор фактов и подготовка обращений.'],
  ['Общаться и собирать людей', 'Организатор', 'Попробуй помощь на событии, координацию участников и работу внутри команды.'],
  ['Объяснять сложное простыми словами', 'Медиа-волонтёр', 'Подключайся к анонсам, историям проектов и информационной поддержке.'],
  ['Делать руками и видеть быстрый итог', 'Полевой активист', 'Выбирай практические акции, выезды и задачи с видимым результатом.'],
];

function SectionLabel({ number, children, light = false }) {
  return <div className={`section-label ${light ? 'section-label--light' : ''}`}><span>{number}</span><i />{children}</div>;
}

function App() {
  const [activeValue, setActiveValue] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [activePath, setActivePath] = useState(0);
  const [eventFilter, setEventFilter] = useState('all');
  const [quizRole, setQuizRole] = useState(null);

  return (
    <main>
      <section className="hero">
        <img className="hero__image" src="./assets/hero-tree.png" alt="Участники Молодёжи ЛДПР высаживают дерево" />
        <div className="hero__shade" />
        <div className="hero__content shell">
          <div className="platform-mark"><span>мы молодые</span><small>карточка сообщества</small></div>
          <div className="ldpr-wordmark"><small>МОЛОДЁЖЬ</small><strong>ЛДПР</strong></div>
          <h1>Не наблюдай.<br /><em>Влияй.</em></h1>
          <p>Команда для молодых людей, которые хотят превращать идеи, вопросы и проблемы вокруг в конкретные действия.</p>
          <a className="primary-action" href="#about">Смотреть карточку <span>↓</span></a>
        </div>
        <div className="hero__facts shell">
          <div><small>Статус</small><b>Официальное молодёжное сообщество ЛДПР</b></div>
          <div><small>Формат</small><b>Очно + онлайн</b></div>
          <div><small>География</small><b>Красноярский край + федеральная сеть</b></div>
        </div>
      </section>

      <section id="about" className="section section--light">
        <div className="shell">
          <SectionLabel number="01">Витрина сообщества</SectionLabel>
          <div className="split-heading">
            <h2>Кто мы —<br />за 10 секунд</h2>
            <p>Молодёжное сообщество, где идея или проблема становится командной задачей, а затем — конкретным действием.</p>
          </div>
          <div className="network-stats">
            <article><strong>85</strong><span>регионов<br />в федеральной сети</span></article>
            <article><strong>3</strong><span>способа сделать<br />первый шаг</span></article>
            <article><strong>1</strong><span>идея может стать<br />реальным действием</span></article>
          </div>
          <div className="identity-grid">
            <article><span>ДЛЯ КОГО</span><h3>Для тех, кому не всё равно</h3><p>Не нужно заранее быть активистом. Достаточно желания попробовать и разобраться.</p></article>
            <article><span>ПОЧЕМУ МЫ</span><h3>Проблема превращается в действие</h3><p>Помогаем пройти путь от наблюдения до конкретного, видимого результата.</p></article>
            <article><span>ГДЕ МЫ</span><h3>Рядом и на связи</h3><p>Очные активности в Красноярском крае и возможности федеральной сети.</p></article>
          </div>

          <div className="action-route" aria-label="Путь от проблемы к действию">
            <div><span>01</span><b>Проблема</b><small>Замечаешь то, что хочется изменить</small></div>
            <i>→</i>
            <div><span>02</span><b>Команда</b><small>Находишь людей и поддержку</small></div>
            <i>→</i>
            <div><span>03</span><b>Действие</b><small>Доводишь инициативу до результата</small></div>
          </div>

          <div className="activity-grid">
            {activities.map((item, index) => <article key={item[0]}><span>0{index + 1}</span><h3>{item[0]}</h3><p>{item[1]}</p></article>)}
          </div>

          <div className="tag-system" aria-label="Теги сообщества для рекомендаций">
            <div><small>НАПРАВЛЕНИЕ</small><span>#молодёжная_политика</span><span>#социальные_проекты</span><span>#общественный_контроль</span></div>
            <div><small>ФОРМАТ</small><span>#гибрид</span></div>
            <div><small>УРОВЕНЬ</small><span>#новичок</span><span>#активист</span><span>#лидер</span></div>
          </div>

          <div className="coverage-block">
            <article className="coverage-map">
              <div className="coverage-map__rings"><i /><i /><i /><b>●</b></div>
              <div><span>ГЕОЛОКАЦИЯ И ОХВАТ</span><h3>Красноярск → весь край</h3><p>Очные активности проходят в Красноярском крае, онлайн-возможности доступны через федеральную сеть.</p><small>Точка: Красноярск, пр. Мира, 79, стр. 3</small></div>
            </article>
            <article className="problem-number"><span>ПОЧЕМУ ЭТО ВАЖНО</span><strong>1 + 0 = 0</strong><h3>Одна проблема без обращения — ноль официальных действий.</h3><p>Команда помогает собрать факты, сформулировать запрос и направить его туда, где может появиться решение.</p></article>
          </div>
        </div>
      </section>

      <section className="visual-story">
        <figure className="visual-story__lead"><img src="./assets/courtyard-impact.png" alt="Молодые участники обновляют спортивную площадку" /><figcaption><span>01 · ДЕЙСТВИЕ</span><h2>Делаем то,<br />что меняет среду.</h2></figcaption></figure>
        <figure><img src="./assets/project-lab.png" alt="Проектная работа молодёжной команды" /><figcaption>02 · ПРОЕКТНАЯ ПРАКТИКА</figcaption></figure>
        <figure><img src="./assets/hero-tree.png" alt="Экологическая акция молодёжной команды" /><figcaption>03 · СОВМЕСТНОЕ ДЕЛО</figcaption></figure>
        <figure><img src="./assets/day-main.jpeg" alt="Молодёжное событие в Красноярском крае" /><figcaption>04 · СОБЫТИЯ И ЗНАКОМСТВА</figcaption></figure>
        <figure><img src="./assets/business.jpg" alt="Встреча молодёжи с предпринимателем" /><figcaption>05 · ДИАЛОГ С ЭКСПЕРТАМИ</figcaption></figure>
      </section>

      <section className="section section--ink">
        <div className="shell">
          <SectionLabel number="VIDEO" light>Официальная история сообщества</SectionLabel>
          <div className="split-heading split-heading--light">
            <h2>Система<br />изнутри</h2>
            <p>Видео «Экосистема возможностей Молодёжи ЛДПР» — короткий ответ на вопрос, чем живёт сообщество.</p>
          </div>
          <div className="video-frame">
            <video controls playsInline preload="metadata" poster="./assets/video-poster.png">
              <source src="./assets/molodezh-ldpr.mp4" type="video/mp4" />
              Ваш браузер не поддерживает видео.
            </video>
          </div>
        </div>
      </section>

      <section className="section section--lavender">
        <div className="shell">
          <SectionLabel number="02">Продукт и личная польза</SectionLabel>
          <div className="split-heading">
            <h2>Что получит<br />участник</h2>
            <p>Влияние на то, что происходит рядом, опыт реальной работы и люди, с которыми можно расти дальше.</p>
          </div>
          <div className="benefit-calculator">
            <article><span>НЕМАТЕРИАЛЬНАЯ ПОЛЬЗА</span><h3>Быть частью команды</h3><p>Единомышленники, общение, чувство принадлежности, возможность проявить себя и быть услышанным.</p></article>
            <article><span>ПРАКТИЧЕСКАЯ ПОЛЬЗА</span><h3>Получить опыт</h3><p>Навыки коммуникации, организации, публичных выступлений, проектной работы и реальные кейсы для портфолио.</p></article>
          </div>
          <div className="recognition-block">
            <div className="block-title"><span>ПОДДЕРЖКА И ПРИЗНАНИЕ</span><h3>Вклад не остаётся незамеченным</h3></div>
            <div className="recognition-grid">
              {recognition.map((item) => <article key={item[0]}><span>{item[0]}</span><h4>{item[1]}</h4><p>{item[2]}</p></article>)}
            </div>
          </div>
          <div className="value-selector">
            <div className="value-tabs" role="tablist" aria-label="Ценности участия">
              {values.map((item, index) => (
                <button key={item.number} className={activeValue === index ? 'active' : ''} onClick={() => setActiveValue(index)}>
                  <span>{item.number}</span><b>{item.title}</b><small>{item.short}</small>
                </button>
              ))}
            </div>
            <article className="value-detail" key={values[activeValue].number}>
              <span>ЛИЧНАЯ ЦЕННОСТЬ</span>
              <h3>{values[activeValue].title}</h3>
              <p>{values[activeValue].text}</p>
              <div><small>Что останется с тобой</small><b>{values[activeValue].result}</b></div>
            </article>
          </div>

          <div className="trajectory-block">
            <div className="trajectory-block__head"><span>ТРАЕКТОРИЯ РАЗВИТИЯ</span><h3>Расти в своём темпе</h3><p>Не нужно приходить готовым лидером.</p></div>
            <div className="trajectory-steps">
              {trajectory.map((item, index) => (
                <button key={item[0]} className={activeStep === index ? 'active' : ''} onClick={() => setActiveStep(index)}>
                  <span>{item[0]}</span><b>{item[1]}</b>
                </button>
              ))}
            </div>
            <div className="trajectory-result" key={trajectory[activeStep][0]}>
              <span>ЭТАП {trajectory[activeStep][0]}</span><h4>{trajectory[activeStep][1]}</h4><p>{trajectory[activeStep][2]}</p>
            </div>
          </div>

          <div className="opportunities-block">
            <div className="block-title"><span>ДОПОЛНИТЕЛЬНЫЕ ВОЗМОЖНОСТИ</span><h3>Куда можно двигаться дальше</h3></div>
            <div className="opportunities-grid">{opportunities.map((item, index) => <article key={item[0]}><span>0{index + 1}</span><h4>{item[0]}</h4><p>{item[1]}</p></article>)}</div>
          </div>

          <div className="people-block">
            <div className="block-title"><span>ЛЮДИ И ТРАЕКТОРИИ</span><h3>Рост, который уже начался</h3></div>
            <div className="people-grid">{people.map((person) => <a href={person.href} target="_blank" rel="noreferrer" key={person.name}><img src={person.image} alt={person.name} /><div><small>{person.role}</small><h4>{person.name}</h4><p>{person.story}</p><b>Открыть историю ↗</b></div></a>)}</div>
          </div>
        </div>
      </section>

      <section className="section section--results">
        <div className="shell">
          <SectionLabel number="PROOF" light>Галерея результатов</SectionLabel>
          <div className="split-heading split-heading--light">
            <h2>Что уже<br />изменилось</h2>
            <p>Проверки, предложения и обращения, у которых появился видимый результат.</p>
          </div>
          <div className="results-grid">
            {results.map((item) => <a href={item[3]} target="_blank" rel="noreferrer" key={item[1]}><strong>{item[0]}</strong><h3>{item[1]}</h3><p>{item[2]}</p><small>Источник ↗</small></a>)}
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="shell">
          <SectionLabel number="03">Проекты и точки входа</SectionLabel>
          <div className="split-heading">
            <h2>Где можно<br />участвовать</h2>
            <p>Общественный контроль, развитие в реальных задачах и поддержка собственной молодёжной инициативы.</p>
          </div>
          <div className="projects">
            {projects.map((project) => (
              <a className={`project project--${project.tone}`} href={project.href} target="_blank" rel="noreferrer" key={project.number}>
                <span>{project.number}</span><small>{project.category}</small><h3>{project.name}</h3><p>{project.description}</p><b>{project.forWhom}</b><i>↗</i>
              </a>
            ))}
          </div>

          <div className="entry-block">
            <div className="entry-block__heading"><span>ПЕРВЫЙ ШАГ</span><h3>Как хочешь начать?</h3><p>Предложи идею, познакомься на событии или выбери постоянную команду.</p></div>
            <div className="entry-picker">
              <div className="entry-tabs">
                {entryPaths.map((path, index) => <button className={activePath === index ? 'active' : ''} onClick={() => setActivePath(index)} key={path.time}><span>{path.time}</span><b>{path.title}</b></button>)}
              </div>
              <div className="entry-result" key={entryPaths[activePath].time}>
                <span>ТВОЙ СТАРТ</span><h4>{entryPaths[activePath].time}</h4><h5>{entryPaths[activePath].title}</h5><p>{entryPaths[activePath].text}</p>
                <a href={entryPaths[activePath].href} target={entryPaths[activePath].href.startsWith('#') ? undefined : '_blank'} rel={entryPaths[activePath].href.startsWith('#') ? undefined : 'noreferrer'}>Сделать первый шаг <i>→</i></a>
              </div>
            </div>
            <div className="quiet-options">
              <article><span>01</span><h4>Понаблюдать</h4><p>Посмотри события и проекты, чтобы понять, что тебе ближе.</p></article>
              <article><span>02</span><h4>Помочь удалённо</h4><p>Подключись к информационной, аналитической или организационной задаче.</p></article>
              <article><span>03</span><h4>Прийти с другом</h4><p>Первое знакомство можно разделить с человеком, которому доверяешь.</p></article>
            </div>
          </div>

          <div className="events-block">
            <div className="block-title"><span>АФИША БЛИЖАЙШИХ ФОРМАТОВ</span><h3>Выбери, как познакомиться с командой</h3></div>
            <div className="event-filter" role="group" aria-label="Фильтр событий">
              {[['all','Все'],['offline','Офлайн'],['online','Онлайн']].map((item) => <button className={eventFilter === item[0] ? 'active' : ''} onClick={() => setEventFilter(item[0])} key={item[0]}>{item[1]}</button>)}
            </div>
            <div className="event-calendar">
              {eventFormats.filter((event) => eventFilter === 'all' || event.type === eventFilter).map((event) => <article key={event.title} className={`event-card event-card--${event.type}`}><span>{event.format}</span><small>{event.date}</small><h4>{event.title}</h4><p>{event.text}</p><a href="https://krasnoyarsk.ldpr.ru/events/" target="_blank" rel="noreferrer">Проверить актуальную дату ↗</a></article>)}
            </div>
            <p className="events-note">Точные даты и места команда публикует в официальной афише — открой карточку события перед регистрацией.</p>
          </div>

          <div id="needs" className="needs-block">
            <div className="block-title"><span>ОТКРЫТЫЕ ЗАДАЧИ</span><h3>Что можно взять прямо сейчас</h3></div>
            <div className="needs-grid">{openTasks.map((task, index) => <a href={task[3]} target="_blank" rel="noreferrer" key={task[1]}><span>0{index + 1} · {task[0]}</span><h4>{task[1]}</h4><p>{task[2]}</p><b>Взять задачу ↗</b></a>)}</div>
          </div>

          <div className="quiz-block">
            <div className="quiz-block__intro"><span>ТОЧКА ВХОДА БЕЗ СТРЕССА</span><h3>Какая роль тебе ближе?</h3><p>Выбери одно действие — карточка сразу предложит подходящий способ включиться.</p></div>
            <div className="quiz-options">
              {quizRoles.map((role, index) => <button className={quizRole === index ? 'active' : ''} onClick={() => setQuizRole(index)} key={role[0]}><span>0{index + 1}</span>{role[0]}</button>)}
            </div>
            <div className={`quiz-result ${quizRole === null ? 'quiz-result--empty' : ''}`}>
              {quizRole === null ? <><span>ТВОЙ РЕЗУЛЬТАТ</span><h4>Выбери вариант</h4><p>Здесь появится рекомендация без анкеты и регистрации.</p></> : <><span>ТВОЯ РОЛЬ</span><h4>{quizRoles[quizRole][1]}</h4><p>{quizRoles[quizRole][2]}</p><a href={quizRole === 0 ? 'https://krasnoyarsk.ldpr.ru/treatment/' : 'https://krasnoyarsk.ldpr.ru/registration/'} target="_blank" rel="noreferrer">Попробовать эту роль →</a></>}
            </div>
          </div>

          <div className="materials-block">
            <div className="block-title"><span>ОФИЦИАЛЬНЫЕ МАТЕРИАЛЫ</span><h3>Проверить и узнать больше</h3></div>
            <div className="materials-links">{materials.map((item) => <a href={item[1]} target="_blank" rel="noreferrer" key={item[0]}><span>{item[0]}</span><b>↗</b></a>)}</div>
          </div>
        </div>
      </section>

      <section className="final-section">
        <img src="./assets/courtyard-impact.png" alt="Команда Молодёжи ЛДПР за работой" />
        <div className="final-section__shade" />
        <div className="final-section__content shell">
          <div className="ldpr-wordmark"><small>МОЛОДЁЖЬ</small><strong>ЛДПР</strong></div>
          <h2>Не обязательно приходить<br />готовым лидером.</h2>
          <h3>Достаточно, чтобы тебе было <em>не всё равно.</em></h3>
          <a href="https://krasnoyarsk.ldpr.ru/registration/" target="_blank" rel="noreferrer">Вступить в команду <span>→</span></a>
          <div className="contacts"><span>Красноярск, пр. Мира, 79, стр. 3</span><span>+7 (391) 211-10-33</span><span>krasnoyarsk@ldpr.ru</span></div>
        </div>
      </section>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
