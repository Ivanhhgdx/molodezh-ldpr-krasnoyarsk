const { useState } = React;

const values = [
  {
    number: '01',
    title: 'Влияние',
    short: 'Решать местные проблемы',
    text: 'Нашёл проблему — собери факты, напиши обращение и добейся ответа.',
    result: 'Опыт работы с реальными обращениями',
  },
  {
    number: '02',
    title: 'Опыт',
    short: 'Учиться на реальных задачах',
    text: 'Помогай на мероприятиях, готовь проекты, выступай и работай в команде.',
    result: 'Навыки и проекты для портфолио',
  },
  {
    number: '03',
    title: 'Команда',
    short: 'Работать с единомышленниками',
    text: 'Знакомься с активистами, организаторами, наставниками и депутатами.',
    result: 'Полезные знакомства и поддержка',
  },
];

const trajectory = [
  ['01', 'Знакомство', 'Приходишь на встречу и выбираешь направление.'],
  ['02', 'Активист', 'Берёшь первую задачу или участвуешь в мероприятии.'],
  ['03', 'Организатор', 'Отвечаешь за часть проекта и координируешь команду.'],
  ['04', 'Лидер', 'Запускаешь свой проект и отвечаешь за результат.'],
];

const activities = [
  ['Решаем проблемы', 'Проводим проверки, пишем обращения и контролируем, что изменилось.'],
  ['Учимся на практике', 'Организуем события, готовим проекты и работаем с экспертами.'],
  ['Собираем команду', 'Знакомим молодых людей с активистами, наставниками, депутатами и предпринимателями.'],
];

const opportunities = [
  ['Стажировки', 'Работай с реальными задачами и узнай, как устроена общественная и политическая работа.'],
  ['Свой проект', 'Предложи идею, собери команду и запусти проект.'],
  ['Федеральные проекты', 'Участвуй в программах, конкурсах и событиях сети в 85 регионах.'],
];

const recognition = [
  ['01', 'Служебные письма', 'Можем подготовить письмо для освобождения от учёбы или работы на время согласованного мероприятия.'],
  ['02', 'Сертификаты', 'Активные участники получают сертификаты и подтверждение своей работы.'],
  ['03', 'Помощник депутата', 'Участники с хорошими результатами могут получить статус помощника депутата.'],
  ['04', 'Грамоты и благодарности', 'За хорошую работу выдаём грамоты и благодарственные письма.'],
];

const people = [
  {
    name: 'Семён Колесников',
    role: 'Руководитель молодёжной организации',
    story: 'Проводит встречи и помогает участникам разобраться в общественной и парламентской работе.',
    image: './assets/semen.jpeg',
    href: 'https://krasnoyarsk.ldpr.ru/event/352807/',
  },
  {
    name: 'Степан Раткевич',
    role: 'Участник и молодёжный парламентарий',
    story: 'Добился освещения дороги во дворе: зафиксировал проблему и довёл обращение до результата.',
    image: './assets/stepan.png',
    href: 'https://krasnoyarsk.ldpr.ru/events/403596',
  },
  {
    name: 'Роман Еремеев',
    role: 'Предприниматель и приглашённый эксперт',
    story: 'Рассказал участникам, как работает производство и как запустить своё дело.',
    image: './assets/business.jpg',
    href: 'https://krasnoyarsk.ldpr.ru/event/ot-90-kh-do-nashikh-dney-molodyezhka-ldpr-obsudila-s-deystvuyushchim-proizvodstvennikom-kak-menyaets/',
  },
];

const results = [
  ['57', 'Маркировок исправлено', 'Нарушения исправили после повторной проверки магазина «Эскадра».', 'https://krasnoyarsk.ldpr.ru/event/344752'],
  ['43', 'Товара снято с полок', 'Некачественные товары убрали с продажи в магазине «Пламя-81».', 'https://krasnoyarsk.ldpr.ru/event/277401'],
  ['28', 'Предложений подготовлено', 'Предложения собрали после встречи с руководителем производства.', 'https://krasnoyarsk.ldpr.ru/event/ot-90-kh-do-nashikh-dney-molodyezhka-ldpr-obsudila-s-deystvuyushchim-proizvodstvennikom-kak-menyaets/'],
  ['12', 'Дорог освещено', 'Участники добились решения проблем с освещением.', 'https://krasnoyarsk.ldpr.ru/events/403596'],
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
    description: 'Проверяем магазины, фиксируем нарушения и добиваемся их устранения.',
    forWhom: 'Подойдёт тем, кто хочет быстро увидеть результат.',
    href: 'https://krasnoyarsk.ldpr.ru/event/277401',
    tone: 'violet',
  },
  {
    number: '02',
    name: 'ЛДПР.Старт',
    category: 'Обучение и практика',
    description: 'Стажировки и реальные задачи для развития лидерских и управленческих навыков.',
    forWhom: 'Подойдёт тем, кто хочет стать организатором.',
    href: 'https://krasnoyarsk.ldpr.ru/services/kadrovyy-proekt-ldpr-start/',
    tone: 'lime',
  },
  {
    number: '03',
    name: 'Фонд свободной молодёжи',
    category: 'Поддержка проектов',
    description: 'Помогаем запустить социальный, образовательный, культурный или технологический проект.',
    forWhom: 'Подойдёт тем, у кого уже есть идея.',
    href: 'https://krasnoyarsk.ldpr.ru/services/fond-svobodnoy-molodyezhi/',
    tone: 'coral',
  },
];

const entryPaths = [
  {
    time: 'Постоянно',
    title: 'Вступить в команду',
    text: 'Заполни анкету, выбери направление и получи первую задачу.',
    href: 'https://krasnoyarsk.ldpr.ru/registration/',
  },
  {
    time: 'Одно событие',
    title: 'Прийти на мероприятие',
    text: 'Выбери событие в афише и познакомься с командой.',
    href: 'https://krasnoyarsk.ldpr.ru/events/',
  },
  {
    time: '15 минут',
    title: 'Взять небольшую задачу',
    text: 'Собери факт, помоги с анонсом или подготовь обращение.',
    href: '#needs',
  },
];

const eventFormats = [
  { type: 'offline', format: 'ОЧНО', title: 'Встреча команды', date: 'Дата указана в афише', text: 'Расскажем о проектах и познакомим с командой.' },
  { type: 'offline', format: 'ОЧНО', title: 'Выход «Дозор»', date: 'После регистрации', text: 'Проверим торговую точку и зафиксируем нарушения.' },
  { type: 'online', format: 'ОНЛАЙН', title: 'Разбор идеи или обращения', date: 'По записи', text: 'Поможем составить план действий.' },
];

const openTasks = [
  ['15 мин', 'Сообщить о проблеме', 'Сделай фото, укажи адрес и коротко опиши проблему.', 'https://krasnoyarsk.ldpr.ru/treatment/'],
  ['30 мин', 'Помочь с анонсом', 'Напиши короткий текст или помоги распространить анонс события.', 'https://krasnoyarsk.ldpr.ru/events/'],
  ['45 мин', 'Подготовить обращение', 'Собери факты и составь понятное описание проблемы.', 'https://krasnoyarsk.ldpr.ru/treatment/'],
];

const quizRoles = [
  ['Искать проблемы и собирать факты', 'Исследователь', 'Участвуй в проверках, собирай факты и готовь обращения.'],
  ['Общаться и собирать людей', 'Организатор', 'Помогай проводить события и координировать участников.'],
  ['Писать тексты и делать контент', 'Медиа-волонтёр', 'Готовь анонсы, фотографии и истории проектов.'],
  ['Участвовать в выездах и акциях', 'Полевой активист', 'Выбирай проверки, выезды и практические задачи.'],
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
          <h1>Не наблюдай.<br /><em>Действуй.</em></h1>
          <p>Решай проблемы, запускай проекты и получай опыт вместе с командой.</p>
          <a className="primary-action" href="#about">Что можно делать <span>↓</span></a>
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
            <h2>Кто мы</h2>
            <p>Мы — молодёжная команда ЛДПР в Красноярском крае. Решаем местные проблемы, проводим мероприятия и запускаем проекты.</p>
          </div>
          <div className="network-stats">
            <article><strong>85</strong><span>регионов<br />в федеральной сети</span></article>
            <article><strong>3</strong><span>способа<br />начать</span></article>
            <article><strong>1</strong><span>задача для<br />первого шага</span></article>
          </div>
          <div className="identity-grid">
            <article><span>КТО МОЖЕТ УЧАСТВОВАТЬ</span><h3>Любой молодой человек</h3><p>Опыт не нужен. Выбери интересную задачу и начни с малого.</p></article>
            <article><span>ЧТО ДЕЛАЕМ</span><h3>Решаем проблемы и запускаем проекты</h3><p>Собираем факты, пишем обращения, проводим акции и контролируем результат.</p></article>
            <article><span>ГДЕ РАБОТАЕМ</span><h3>Красноярский край и онлайн</h3><p>Участвуй очно в регионе или подключайся к задачам онлайн.</p></article>
          </div>

          <div className="action-route" aria-label="Путь от проблемы к действию">
            <div><span>01</span><b>Проблема</b><small>Находишь проблему и фиксируешь факты</small></div>
            <i>→</i>
            <div><span>02</span><b>Команда</b><small>Готовит обращение или проект</small></div>
            <i>→</i>
            <div><span>03</span><b>Результат</b><small>Получает ответ и проверяет изменения</small></div>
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
              <div><span>ГДЕ МЫ</span><h3>Красноярск и весь край</h3><p>Очные мероприятия проходят в Красноярском крае. Часть задач доступна онлайн.</p><small>Адрес: Красноярск, пр. Мира, 79, стр. 3</small></div>
            </article>
            <article className="problem-number"><span>КАК МЫ ПОМОГАЕМ</span><strong>1 обращение</strong><h3>Чтобы проблему рассмотрели, её нужно правильно оформить.</h3><p>Поможем собрать факты, написать текст и отправить обращение.</p></article>
          </div>
        </div>
      </section>

      <section className="visual-story">
        <figure className="visual-story__lead"><img src="./assets/courtyard-impact.png" alt="Молодые участники обновляют спортивную площадку" /><figcaption><span>01 · БЛАГОУСТРОЙСТВО</span><h2>Меняем то,<br />что рядом.</h2></figcaption></figure>
        <figure><img src="./assets/project-lab.png" alt="Проектная работа молодёжной команды" /><figcaption>02 · РАБОТА НАД ПРОЕКТАМИ</figcaption></figure>
        <figure><img src="./assets/hero-tree.png" alt="Экологическая акция молодёжной команды" /><figcaption>03 · ЭКОЛОГИЧЕСКИЕ АКЦИИ</figcaption></figure>
        <figure><img src="./assets/day-main.jpeg" alt="Молодёжное событие в Красноярском крае" /><figcaption>04 · МЕРОПРИЯТИЯ</figcaption></figure>
        <figure><img src="./assets/business.jpg" alt="Встреча молодёжи с предпринимателем" /><figcaption>05 · ВСТРЕЧИ С ЭКСПЕРТАМИ</figcaption></figure>
      </section>

      <section className="section section--ink">
        <div className="shell">
          <SectionLabel number="VIDEO" light>Видео о сообществе</SectionLabel>
          <div className="split-heading split-heading--light">
            <h2>Как всё<br />работает</h2>
            <p>Посмотри, чем занимается Молодёжь ЛДПР и какие возможности есть у участников.</p>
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
          <SectionLabel number="02">Что получает участник</SectionLabel>
          <div className="split-heading">
            <h2>Что ты<br />получишь</h2>
            <p>Реальный опыт, полезные знакомства, поддержку и документы, которые подтверждают твою работу.</p>
          </div>
          <div className="benefit-calculator">
            <article><span>КОМАНДА</span><h3>Полезные знакомства</h3><p>Работай с активистами, организаторами, наставниками, депутатами и экспертами.</p></article>
            <article><span>ОПЫТ</span><h3>Реальные задачи</h3><p>Организуй события, готовь обращения, выступай и запускай проекты.</p></article>
          </div>
          <div className="recognition-block">
            <div className="block-title"><span>ДОКУМЕНТЫ И СТАТУСЫ</span><h3>Что получают активные участники</h3></div>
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
              <span>ЧТО ЭТО ДАЁТ</span>
              <h3>{values[activeValue].title}</h3>
              <p>{values[activeValue].text}</p>
              <div><small>Результат</small><b>{values[activeValue].result}</b></div>
            </article>
          </div>

          <div className="trajectory-block">
            <div className="trajectory-block__head"><span>РОСТ В КОМАНДЕ</span><h3>От первой задачи до своего проекта</h3><p>Начни с простого и бери больше ответственности, когда будешь готов.</p></div>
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
            <div className="block-title"><span>СЛЕДУЮЩИЙ УРОВЕНЬ</span><h3>Что доступно дальше</h3></div>
            <div className="opportunities-grid">{opportunities.map((item, index) => <article key={item[0]}><span>0{index + 1}</span><h4>{item[0]}</h4><p>{item[1]}</p></article>)}</div>
          </div>

          <div className="people-block">
            <div className="block-title"><span>ЛЮДИ</span><h3>Примеры участников и экспертов</h3></div>
            <div className="people-grid">{people.map((person) => <a href={person.href} target="_blank" rel="noreferrer" key={person.name}><img src={person.image} alt={person.name} /><div><small>{person.role}</small><h4>{person.name}</h4><p>{person.story}</p><b>Подробнее ↗</b></div></a>)}</div>
          </div>
        </div>
      </section>

      <section className="section section--results">
        <div className="shell">
          <SectionLabel number="РЕЗУЛЬТАТЫ" light>Что уже сделано</SectionLabel>
          <div className="split-heading split-heading--light">
            <h2>Конкретные<br />результаты</h2>
            <p>Примеры проверок и обращений, после которых появились изменения.</p>
          </div>
          <div className="results-grid">
            {results.map((item) => <a href={item[3]} target="_blank" rel="noreferrer" key={item[1]}><strong>{item[0]}</strong><h3>{item[1]}</h3><p>{item[2]}</p><small>Источник ↗</small></a>)}
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="shell">
          <SectionLabel number="03">Проекты</SectionLabel>
          <div className="split-heading">
            <h2>Выбери<br />проект</h2>
            <p>Проверяй магазины, проходи стажировки или запускай свою идею.</p>
          </div>
          <div className="projects">
            {projects.map((project) => (
              <a className={`project project--${project.tone}`} href={project.href} target="_blank" rel="noreferrer" key={project.number}>
                <span>{project.number}</span><small>{project.category}</small><h3>{project.name}</h3><p>{project.description}</p><b>{project.forWhom}</b><i>↗</i>
              </a>
            ))}
          </div>

          <div className="entry-block">
            <div className="entry-block__heading"><span>КАК НАЧАТЬ</span><h3>Выбери удобный вариант</h3><p>Вступи в команду, приходи на событие или возьми небольшую задачу.</p></div>
            <div className="entry-picker">
              <div className="entry-tabs">
                {entryPaths.map((path, index) => <button className={activePath === index ? 'active' : ''} onClick={() => setActivePath(index)} key={path.time}><span>{path.time}</span><b>{path.title}</b></button>)}
              </div>
              <div className="entry-result" key={entryPaths[activePath].time}>
                <span>ВАРИАНТ</span><h4>{entryPaths[activePath].time}</h4><h5>{entryPaths[activePath].title}</h5><p>{entryPaths[activePath].text}</p>
                <a href={entryPaths[activePath].href} target={entryPaths[activePath].href.startsWith('#') ? undefined : '_blank'} rel={entryPaths[activePath].href.startsWith('#') ? undefined : 'noreferrer'}>Начать <i>→</i></a>
              </div>
            </div>
            <div className="quiet-options">
              <article><span>01</span><h4>Посмотреть события</h4><p>Открой афишу и выбери интересное мероприятие.</p></article>
              <article><span>02</span><h4>Взять задачу онлайн</h4><p>Помоги с текстом, информацией или организацией.</p></article>
              <article><span>03</span><h4>Прийти с другом</h4><p>На первое мероприятие можно прийти вместе.</p></article>
            </div>
          </div>

          <div className="events-block">
            <div className="block-title"><span>МЕРОПРИЯТИЯ</span><h3>Выбери очный или онлайн-формат</h3></div>
            <div className="event-filter" role="group" aria-label="Фильтр событий">
              {[['all','Все'],['offline','Офлайн'],['online','Онлайн']].map((item) => <button className={eventFilter === item[0] ? 'active' : ''} onClick={() => setEventFilter(item[0])} key={item[0]}>{item[1]}</button>)}
            </div>
            <div className="event-calendar">
              {eventFormats.filter((event) => eventFilter === 'all' || event.type === eventFilter).map((event) => <article key={event.title} className={`event-card event-card--${event.type}`}><span>{event.format}</span><small>{event.date}</small><h4>{event.title}</h4><p>{event.text}</p><a href="https://krasnoyarsk.ldpr.ru/events/" target="_blank" rel="noreferrer">Открыть афишу ↗</a></article>)}
            </div>
            <p className="events-note">Точные даты и адреса указаны в официальной афише.</p>
          </div>

          <div id="needs" className="needs-block">
            <div className="block-title"><span>ПРОСТЫЕ ЗАДАЧИ</span><h3>Начни сегодня</h3></div>
            <div className="needs-grid">{openTasks.map((task, index) => <a href={task[3]} target="_blank" rel="noreferrer" key={task[1]}><span>0{index + 1} · {task[0]}</span><h4>{task[1]}</h4><p>{task[2]}</p><b>Взять задачу ↗</b></a>)}</div>
          </div>

          <div className="quiz-block">
            <div className="quiz-block__intro"><span>ПОДБЕРИ ЗАДАЧУ</span><h3>Что тебе нравится делать?</h3><p>Выбери вариант и получи рекомендацию.</p></div>
            <div className="quiz-options">
              {quizRoles.map((role, index) => <button className={quizRole === index ? 'active' : ''} onClick={() => setQuizRole(index)} key={role[0]}><span>0{index + 1}</span>{role[0]}</button>)}
            </div>
            <div className={`quiz-result ${quizRole === null ? 'quiz-result--empty' : ''}`}>
              {quizRole === null ? <><span>РЕЗУЛЬТАТ</span><h4>Выбери вариант</h4><p>Мы покажем подходящую роль.</p></> : <><span>ТВОЯ РОЛЬ</span><h4>{quizRoles[quizRole][1]}</h4><p>{quizRoles[quizRole][2]}</p><a href={quizRole === 0 ? 'https://krasnoyarsk.ldpr.ru/treatment/' : 'https://krasnoyarsk.ldpr.ru/registration/'} target="_blank" rel="noreferrer">Начать →</a></>}
            </div>
          </div>

          <div className="materials-block">
            <div className="block-title"><span>ССЫЛКИ</span><h3>Подробнее о проектах</h3></div>
            <div className="materials-links">{materials.map((item) => <a href={item[1]} target="_blank" rel="noreferrer" key={item[0]}><span>{item[0]}</span><b>↗</b></a>)}</div>
          </div>
        </div>
      </section>

      <section className="final-section">
        <img src="./assets/courtyard-impact.png" alt="Команда Молодёжи ЛДПР за работой" />
        <div className="final-section__shade" />
        <div className="final-section__content shell">
          <div className="ldpr-wordmark"><small>МОЛОДЁЖЬ</small><strong>ЛДПР</strong></div>
          <h2>Хочешь участвовать?</h2>
          <h3>Заполни анкету и выбери <em>направление.</em></h3>
          <a href="https://krasnoyarsk.ldpr.ru/registration/" target="_blank" rel="noreferrer">Вступить в команду <span>→</span></a>
          <div className="contacts"><span>Красноярск, пр. Мира, 79, стр. 3</span><span>+7 (391) 211-10-33</span><span>krasnoyarsk@ldpr.ru</span></div>
        </div>
      </section>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
