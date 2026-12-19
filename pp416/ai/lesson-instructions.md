# ProfiProfit AI Generation Kit — Exchange v1
Для ChatGPT, Gemini, Claude, DeepSeek и других ИИ.

## Обязательный порядок
1. Прочитай этот документ, TEACHING-RULES.md, EXERCISE-REFERENCE.md, exchange-v1.ai.schema.json и подходящие *.example.json. Предыдущие уроки и профили учеников служат источником учебного контекста, НЕ техническими шаблонами. Старые типы из них не копируй.
2. Определи назначение результата: новый урок, дополнительные упражнения, резерв или домашняя работа. При неоднозначности задай один вопрос. Согласуй план упражнений (тип, цель, содержание, время, материалы), прежде чем генерировать JSON, если преподаватель явно не просит сразу файл. После согласования не подменяй типы, тему, объём, источники.
3. Сформируй весь JSON-файл целиком. Используй только закрытый перечень режимов и полей, не придумывай новые. Схема AI строже совместимого импортера и определяет допустимое новое авторство. Не используй upstream-схему или старые примеры для расширения разрешённого списка.
4. Если доступны Python и validate.py из ZIP, запусти локальную проверку: `python validate.py --purpose lesson lesson.json` (вместо lesson: exercises, reserve или homework по назначению). Требуется jsonschema: `python -m pip install jsonschema`. Исправь все ERROR и проверь снова. PENDING означает необходимое вложение/разметку, а не техническую ошибку. Не утверждай, что запускал валидатор или проверил импорт, если этого не делал.
5. Верни UTF-8 JSON для скачивания без Markdown-обёртки внутри файла. Назови отдельно незакрытые медиа-запросы и отсутствующие источники. Если нет среды выполнения, проверь вручную по схеме и честно сообщи, что автоматическая проверка не выполнялась. Не выдавай незавершённое за готовое.

## Формат результата (точные корневые поля)
- Новый урок: {"format":"profiprofit-exchange","version":1,"kind":"lesson","plan":{...}}. Только эти четыре поля. Метаданные исключительно внутри plan. Не включай домашнюю работу в этот файл.
- Одно упражнение (массив blocks из одного элемента), набор упражнений, резерв или отдельная домашняя работа: {"format":"profiprofit-exchange","version":1,"kind":"exercises","blocks":[...]}. Только эти четыре поля. Никаких title, grammar, vocabulary, topicTags, plan или stages в корне. Каждый блок: stage="target", objectives=[]; импортер назначает выбранную секцию и новые ID. Импортируй домашку в секцию Homework именно того урока, к которому она относится.
- Обычный дополнительный блок: scope="lesson". Резерв: scope="reserve", hiddenFromStudent=true, reserveForLesson=true одновременно. Домашний блок: scope="homework", без резервных флагов.

## Приоритет
Явная пользовательская инструкция определяет учебное содержание и цель файла. Технический формат и закрытый перечень определяются AI-схемой и EXERCISE-REFERENCE.md. TEACHING-RULES.md задаёт методические умолчания; индивидуальный профиль уточняет их. Если запрошенный технический режим не разрешён, сообщи об этом и предложи разрешённый аналог. При конфликте технических источников не угадывай.

## Что приложить к ИИ
START-HERE.md, TEACHING-RULES.md, EXERCISE-REFERENCE.md, exchange-v1.ai.schema.json, четыре *.example.json, validate.py (если ИИ умеет исполнять код), обезличенные цели. Не передавай профили, Live Notes и приватные материалы. Не загружай старые технические инструкции, QA fixtures, документацию Diagnostic Exchange или upstream-схему в качестве шаблона генерации.

# Методические правила
- Учитывай возраст, CEFR, цели, темп, учебник, пройденные темы, обезличенное описание трудностей. Отличай запланированное от реально пройденного. Не выдумывай данные ученика, страницы, аудиотреки, реальные видео или учебники. Если учебник/страница отсутствует, сообщи; предложи оригинальный материал, не называя его заданием учебника.
- Взрослые: ученические инструкции, тексты, подсказки, шпаргалки, callouts и текст изображений на английском. Русский только в переводах/заданиях RU→EN или по явной просьбе. Дети: английские инструкции, краткое русское дублирование согласно профилю (для Тимофея обязательно). Изображения для уроков английского: видимый текст на английском, если не явно запрошен перевод. Учительские заметки — по предпочтению преподавателя, не содержат персональных данных.
- Сначала Warm-up / Lead-in (включая рециркуляцию и коррекцию ошибок); затем Presentation, Controlled Practice, Freer Practice / Production, Review / Consolidation, Cool-down / Wrap-up по методической цели. Секции можно повторять/переставлять, но нельзя изобретать новые имена. Названия Pronunciation Clinic, Interview Toolkit, Role Play и др. — title блока, не технический тип и не секция.
- По умолчанию 60 минут. plan.duration = сумма минут основных секций. Каждая секция.minutes = сумма минут её блоков scope=lesson. Резерв и домашка исключены. Оставляй время на инструкции, обсуждение, исправление и произношение. Финальную тренировку делай легко пропускаемой/резервной по потребности. Не дополняй основной урок искусственно до 60 минут повторяющимися упражнениями.
- plan.framework: PPP, TTT, TBL, Guided Discovery или Custom; schemaVersion=1; age и cefr — строки; цели и этапы имеют ID, ссылки корректны. readiness=draft, если материалы ещё нужно прикрепить. 2–3 английских тега по умолчанию (допустимо 2–5): grammar и vocabulary — один тег на строку (\n), topicTags — массив строк.
- Не меньше одного уместного аудио или видео на полный урок. Если источника нет, предусмотрено mediaRequests и сценарий для записи в teacherNote; предоставь сценарий отдельно по просьбе. Не выдумывай URL/номера треков. Вопросы на понимание соответствуют фактическому тексту.
- Инструкцию ученику (не title) помещай жирным первым абзацем content, затем пустая строка и материал. instructions всегда "". Не дублируй title. В Text / Reading, Inline Choice, Gap Fill, Typed Gap это основной редактор, в прочих типах Add text. Если нужен специальный rich HTML, content содержит plain без Markdown-маркеров, начало инструкции оформляется strong в HTML.
- Markdown по умолчанию: **bold**, *italic*, __underline__, ~~strike~~, ==highlight==, ||spoiler||, #/##/###, списки, цитаты, разделители, HTTP(S)-ссылки, таблицы с внешними вертикальными чертами, inline code, закрытые кодовые блоки, статические чек-листы. Не добавляй лишние пустые строки или номера, если нумерация уже создаётся UI. Короткие поля ввода предпочтительны. Примеры/реплики должны звучать естественно.
- teacherNote — приватные подсказки преподавателю; ключи/хинты для обсуждения под спойлером по необходимости. Не дублируй технические ключи в ученическом content, не делай готовый ответ видимой подсказкой. Для самостоятельной домашки teacherNote не добавлять, Answer key в конце под спойлером, если нужен для самопроверки. Домашка — отдельный JSON, короткая, связана с последним пройденным уроком.
- Выбор вариантов: правдоподобные дистракторы по уровню; не делай все верные ответы первыми; варианты в исходном порядке согласованы с индексами. Не переставляй ключи после генерации. Перемешивание плиток/банка выполняется платформой, не меняй правильный порядок данных.
- Vocabulary List: word, ipa, translation; IPA нужного варианта английского, без Markdown. Для pronunciation drill используй знакомые ошибки + новую небольшую порцию, подсветку ударения/проблемных звуков; при необходимости отдельные примеры в content. Для взрослых английские определения/примеры плюс перевод по потребности. Для новых слов короткие контекстные примеры.

# Закрытый технический справочник — 17 типов / 19 вариантов
Во всех строках «—» означает отсутствие поля choiceMode (не null и не пустая строка). Для каждого режима есть отдельный рабочий блок в exercise-types.example.json. Не создавай questions без single, writing, discussion, speaking, roleplay, quiz, pronunciation или произвольные типы. Для свободной устной и письменной практики используй text без choiceMode.

| Тип | type | choiceMode | Данные |
|---|---|---|---|
| Text / Reading | text | — | content; items=[] |
| Matching | matching | — | items: prompt, expected |
| True / False | true_false | — | items: prompt, expected="True" или "False" |
| Multiple Choice | questions | single | items: prompt, options, choiceAnswerIndices; при одном ключе также choiceAnswerIndex и expected |
| Inline Choice | text | inline | content с маркерами, items: inlineChoiceId, prompt, options, choiceAnswerIndex, expected |
| Gap Fill (Text) | gaps | — | content с ____, items: prompt="", expected |
| Type the Missing Word | gaps | typed | то же + gapSize=short/long/multiline |
| Ordering | ranking | — | items: prompt в правильном порядке |
| Free Ordering | ranking | — | freeOrdering=true; items: prompt, без ключа |
| Build a Sentence | ranking | sentence | items: sentenceId, prompt, expected, options, sentenceTiles[] |
| Build a Word | ranking | letters | items: letterWordId, prompt (необязательная по смыслу подсказка, пустая строка допустима), expected |
| Sort into Columns | text | columns | columns [{id,title}], items [{columnWordId,prompt,expected: ID колонки}] |
| Free Sorting | text | free_columns | columns [{id,title}], items [{columnWordId,prompt}], без expected |
| Image / Gallery | text | gallery | items=[], mediaRequests: image/gallery |
| Image Labeling | text | image_labeling | items=[], image/label, labelZones или labelPendingAnswers |
| Image Gap Fill | text | image_gap | то же; imageGapMode="type" |
| Media / YouTube | video | — | items=[], mediaRequests audio/video target media или реальный mediaLinks/externalMedia |
| Vocabulary List | text | vocabulary_list | items=[], vocabularyWords [{word,ipa,translation}] |
| Game / Bingo | text | game | items=[], game={kind:bingo,pairs,size,mode,goal,listenOnly,lives?} |

## Общие поля
Каждый блок: id, stage, title, type, instructions="", content, items, objectives, role (presentation/practice/assessment), scope (lesson/homework/reserve), minutes. Неприменимые поля опускай. Никаких данных владельца, ученика, прогресса, publication, typeConversionBackups, storagePath, подписанных ссылок, токенов, Base64.
Все ID не пустые, уникальные в соответствующей коллекции. Для lesson stage и objectives — существующие ссылки. Для exercises — stage="target", objectives=[].
Reserve требует трёх полей одновременно; не использовать в Homework.
## Ключи и маркеры
- Inline Choice: используй простые ID a1, a2, a3… (только строчные a–f, цифры и дефисы). Каждый маркер ⟦choice:a1⟧ ровно один раз, ID items в порядке маркеров и совпадает 1:1, включая HTML при наличии. expected=prompt=options[choiceAnswerIndex]. Никаких синтетических ID с t, x, пробелами или другими буквами. Не используй синтаксис Bulk Edit.
- Multiple Choice: исходные индексы с нуля. Один ответ: choiceAnswerIndices=[i], choiceAnswerIndex=i, expected=options[i]. Несколько: только choiceAnswerIndices и ясная инструкция выбрать все подходящие. Не путай с диагностикой, где можно выбрать один из нескольких допустимых.
- Gap Fill/Typed Gap: один ____ на каждый expected, в том же порядке. prompt="", без options. **answer** — только Bulk Edit, никогда не в Exchange JSON вместо пропуска. Не добавляй отдельный банк, он формируется из ключей.
- Build a Sentence: sentenceTiles в правильном порядке, каждый tile={id,parts:[...]}; текст плитки=parts через пробел. options — тексты плиток в том же порядке, prompt=expected=options через пробел. Не записывай отдельный вопрос в prompt (это канонический ответ, не подсказка). Для Build an answer задай вопрос или подсказку в items[].sentenceHint. Для Build a Sentence опусти sentenceHint. Формат Bulk Edit «ответ | подсказка» в JSON не используется. Не используй готовый ответ в content. Платформа перемешивает плитки. hintIcon — максимум один Unicode emoji на item (также для Build a Word).
- Ordering: не перемешивай исходные элементы, ключом служит их порядок. Free Ordering не оценивается. Для Columns не вставляй название колонки вместо ID в expected.
- Bingo: game.kind="bingo", size=3/4/5, mode="words" или "pictures", goal="line"/"full", listenOnly boolean, lives boolean при необходимости. pairs — массив [word,picture] по два строковых значения, >=size² уникальных слов, <=100 строк. Для words вторая строка ""; pictures — только если предоставлены реальные поддерживаемые источники, иначе words. Не выдумывай новый вид игры.
## Медиа
- mediaRequests: id, kind (image/audio/video), target (gallery/label/inline для image; media для audio/video), name, опционально caption, source с textbook и известными unit/lesson/page/track, widthPercent=30..100 только для gallery.
- Image zones: если реальная картинка неизвестна, labelZones=[], labelPendingAnswers с известными подписями. Не угадывай координаты. После загрузки разметь зоны. Если геометрия известна: id, answer, x,y,w,h в процентах, w/h>0, x+w и y+h <=100; shape rectangle/oval. Image Gap альтернативы через |. Для перетаскивания используй Image Labeling. Для Image Gap Fill задавай imageGapMode="type".
- Inline изображение: совпадающий UUID mediaRequests.id и data-mec-image в HTML. Не используй img, raw HTML в Markdown, GIPHY/временные ссылки без реального источника.
- mediaLinks: id, videoId (реальный YouTube ID 11 символов), caption. externalMedia: id, url (HTTPS без credentials), kind audio/video, caption. Не подделывай воспроизведение или проверку ссылки.
## Оформление
- editorFormatting только для сложных возможностей, явная пара {plain,html}, поле равно plain точно. HTML не должен менять основной текст (форматирование меняет представление). Допустимые ключи: content, teacherNote; item prompt, expected (только Matching), option:N (нулевые исходные индексы), bank (Gap Fill), tile text (parts через пробел), columns title, zone bank, block distractor:N. Не помещай кнопки, спойлеры или ссылки внутрь плиток. Ключи обычный текст.
- Грамматические схемы: span data-grammar-role="question|auxiliary|subject|verb|object|other"; data-grammar-box="true" по необходимости; обычные пробелы между частями. Не придумывай CSS рамки/размеры.
- Свободные ответы: Text / Reading с editorFormatting.content, plain содержит □, HTML — span data-answer-field с уникальным UUID и data-answer-size="short|long|multiline" вокруг □. Форматированный пример в homework.example.json. Для учительских заметок не добавляй поля ответа или изображения.
- Лимиты исходного пакета: JSON 32 МиБ; gallery <=30, media <=20, label <=1 файл. Этот профиль не генерирует вложенный Base64; файлы прикрепляются отдельно.

## lesson.example.json

```json
{
  "format": "profiprofit-exchange",
  "version": 1,
  "kind": "lesson",
  "plan": {
    "schemaVersion": 1,
    "readiness": "draft",
    "title": "Giving a project update",
    "cefr": "B1",
    "age": "Adults",
    "duration": 60,
    "framework": "PPP",
    "grammar": "Present Perfect\nPast Simple\nTime expressions",
    "vocabulary": "Project updates\nWorkplace communication\nProgress and delays",
    "topicTags": [
      "Work",
      "Project management",
      "Business communication"
    ],
    "outcomes": "Give a concise project update using three target phrases and distinguish completed progress from a finished past event.",
    "objectives": [
      {
        "id": "update",
        "text": "Give a short project update.",
        "criterion": "Use at least three target phrases and describe one completed task and one next step or obstacle."
      }
    ],
    "stages": [
      {
        "id": "warm",
        "name": "Warm-up / Lead-in",
        "minutes": 5,
        "purpose": "Activate familiar language.",
        "notes": "",
        "homework": false,
        "reflection": false
      },
      {
        "id": "pres",
        "name": "Presentation",
        "minutes": 12,
        "purpose": "Identify and clarify phrases for project updates.",
        "notes": "",
        "homework": false,
        "reflection": false
      },
      {
        "id": "practice",
        "name": "Controlled Practice",
        "minutes": 20,
        "purpose": "Practise the target phrases accurately.",
        "notes": "",
        "homework": false,
        "reflection": false
      },
      {
        "id": "production",
        "name": "Freer Practice / Production",
        "minutes": 15,
        "purpose": "Give a short project update.",
        "notes": "",
        "homework": false,
        "reflection": false
      },
      {
        "id": "review",
        "name": "Review / Consolidation",
        "minutes": 5,
        "purpose": "Retrieve useful phrases.",
        "notes": "",
        "homework": false,
        "reflection": false
      },
      {
        "id": "end",
        "name": "Cool-down / Wrap-up",
        "minutes": 3,
        "purpose": "Reflect on the lesson goal.",
        "notes": "",
        "homework": false,
        "reflection": true
      }
    ],
    "blocks": [
      {
        "id": "warm-up",
        "stage": "warm",
        "title": "Project status",
        "type": "text",
        "instructions": "",
        "content": "**Look at the situations. Which one sounds familiar?**\n\n- A project is going well.\n- A task is taking longer than expected.\n- The team has finished an important task.\n\nWhat would you say to your manager?",
        "items": [],
        "objectives": [
          "update"
        ],
        "role": "practice",
        "scope": "lesson",
        "minutes": 5,
        "teacherNote": "Accept short answers. Elicit **on track** if the learner already knows it."
      },
      {
        "id": "model",
        "stage": "pres",
        "title": "A short project update",
        "type": "text",
        "instructions": "",
        "content": "**Read the update. Study the phrases and their meanings.**\n\n**So far**, we have completed the first two tasks. We are **on track** to finish on Friday. However, we are **waiting for** feedback from the client.\n\n| Phrase | Meaning |\n| --- | --- |\n| so far | until now |\n| on track | likely to finish as planned |\n| waiting for | expecting something |",
        "items": [],
        "objectives": [
          "update"
        ],
        "role": "presentation",
        "scope": "lesson",
        "minutes": 7,
        "teacherNote": "Contrast **have completed** with a finished past time."
      },
      {
        "id": "listen",
        "stage": "pres",
        "title": "Listen for the key information",
        "type": "video",
        "instructions": "",
        "content": "**Listen to the teacher's recording. Identify the progress and the problem.**\n\n1. What has the team completed?\n2. What is the team waiting for?",
        "items": [],
        "objectives": [
          "update"
        ],
        "role": "practice",
        "scope": "lesson",
        "minutes": 5,
        "mediaRequests": [
          {
            "id": "recording",
            "kind": "audio",
            "target": "media",
            "name": "Teacher-recorded project update",
            "caption": "A short project update; record the script in Teacher Notes."
          }
        ],
        "teacherNote": "Record or read aloud: We have finished the design. We're on track for Friday, but we're still waiting for the client's feedback.\n\nAnswers: design; client feedback. Attach the recording if available; otherwise read it aloud."
      },
      {
        "id": "match",
        "stage": "practice",
        "title": "Match the phrases",
        "type": "matching",
        "instructions": "",
        "content": "**Match each phrase with its meaning.**",
        "items": [
          {
            "prompt": "**on track**",
            "expected": "likely to finish as planned"
          },
          {
            "prompt": "**so far**",
            "expected": "until now"
          },
          {
            "prompt": "**waiting for**",
            "expected": "expecting something"
          }
        ],
        "objectives": [
          "update"
        ],
        "role": "practice",
        "scope": "lesson",
        "minutes": 5
      },
      {
        "id": "choices",
        "stage": "practice",
        "title": "Choose the best option",
        "type": "questions",
        "instructions": "",
        "content": "**Choose one option for each question.**",
        "items": [
          {
            "prompt": "We've completed two tasks **until now**. Which phrase has the same meaning?",
            "options": [
              "so far",
              "next week",
              "last year"
            ],
            "choiceAnswerIndex": 0,
            "choiceAnswerIndices": [
              0
            ],
            "expected": "so far"
          },
          {
            "prompt": "We expect to finish on time. We are…",
            "options": [
              "behind schedule",
              "on track",
              "out of office"
            ],
            "choiceAnswerIndex": 1,
            "choiceAnswerIndices": [
              1
            ],
            "expected": "on track"
          }
        ],
        "objectives": [
          "update"
        ],
        "role": "practice",
        "scope": "lesson",
        "minutes": 5,
        "choiceMode": "single"
      },
      {
        "id": "typed-gap",
        "stage": "practice",
        "title": "Complete the update",
        "type": "gaps",
        "instructions": "",
        "content": "**Type the missing words.**\n\nWe have ____ the first task. We are ____ track to finish on Friday. We are waiting ____ feedback.",
        "items": [
          {
            "prompt": "",
            "expected": "completed",
            "gapSize": "short"
          },
          {
            "prompt": "",
            "expected": "on",
            "gapSize": "short"
          },
          {
            "prompt": "",
            "expected": "for",
            "gapSize": "short"
          }
        ],
        "objectives": [
          "update"
        ],
        "role": "practice",
        "scope": "lesson",
        "minutes": 5,
        "choiceMode": "typed",
        "teacherNote": "Ask the learner to read the completed sentences aloud."
      },
      {
        "id": "inline",
        "stage": "practice",
        "title": "Choose the verb form",
        "type": "text",
        "instructions": "",
        "content": "**Choose the correct form in each sentence.**\n\nSo far, we ⟦choice:a1⟧ two tasks. Yesterday, we ⟦choice:a2⟧ the design.",
        "items": [
          {
            "inlineChoiceId": "a1",
            "prompt": "have completed",
            "options": [
              "have completed",
              "completed"
            ],
            "choiceAnswerIndex": 0,
            "expected": "have completed"
          },
          {
            "inlineChoiceId": "a2",
            "prompt": "finished",
            "options": [
              "have finished",
              "finished"
            ],
            "choiceAnswerIndex": 1,
            "expected": "finished"
          }
        ],
        "objectives": [
          "update"
        ],
        "role": "practice",
        "scope": "lesson",
        "minutes": 5,
        "choiceMode": "inline",
        "teacherNote": "Use the time expressions as clues."
      },
      {
        "id": "production-task",
        "stage": "production",
        "title": "Give a project update",
        "type": "text",
        "instructions": "",
        "content": "**Give a 60-second update. Then answer follow-up questions.**\n\nImagine you are talking to your manager.\n\n- What have you completed so far?\n- Are you on track?\n- Is anything blocking your progress?\n\nUseful language: ||We have completed… / We're on track… / We're waiting for…||",
        "items": [],
        "objectives": [
          "update"
        ],
        "role": "practice",
        "scope": "lesson",
        "minutes": 15,
        "teacherNote": "Give preparation time. Ask follow-up questions; note errors for delayed correction."
      },
      {
        "id": "review-phrases",
        "stage": "review",
        "title": "Recall the phrases",
        "type": "text",
        "instructions": "",
        "content": "**Say the phrase before revealing it.**\n\nUntil now: ||so far||\nLikely to finish as planned: ||on track||\nExpecting a reply: ||waiting for feedback||",
        "items": [],
        "objectives": [
          "update"
        ],
        "role": "practice",
        "scope": "lesson",
        "minutes": 5
      },
      {
        "id": "reflect",
        "stage": "end",
        "title": "What can you do now?",
        "type": "text",
        "instructions": "",
        "content": "**Reflect on today's goal.**\n\nWhich phrase will you use in your next project update? Give one example.",
        "items": [],
        "objectives": [
          "update"
        ],
        "role": "assessment",
        "scope": "lesson",
        "minutes": 3
      }
    ]
  }
}
```

## homework.example.json

```json
{
  "format": "profiprofit-exchange",
  "version": 1,
  "kind": "exercises",
  "blocks": [
    {
      "id": "hw-gap",
      "stage": "target",
      "title": "Project update phrases",
      "type": "gaps",
      "instructions": "",
      "content": "**Type the missing words.**\n\nWe are ____ track to finish on Friday.\nWe are waiting ____ feedback.",
      "items": [
        {
          "prompt": "",
          "expected": "on",
          "gapSize": "short"
        },
        {
          "prompt": "",
          "expected": "for",
          "gapSize": "short"
        }
      ],
      "objectives": [],
      "role": "practice",
      "scope": "homework",
      "minutes": 3,
      "choiceMode": "typed"
    },
    {
      "id": "hw-practice",
      "stage": "target",
      "title": "Write an update",
      "type": "text",
      "instructions": "",
      "content": "Write three sentences about your project.\n\nMention progress and an obstacle.\n□",
      "items": [],
      "objectives": [],
      "role": "practice",
      "scope": "homework",
      "minutes": 3,
      "editorFormatting": {
        "content": {
          "plain": "Write three sentences about your project.\n\nMention progress and an obstacle.\n□",
          "html": "<strong>Write three sentences about your project.</strong><br><br>Mention progress and an obstacle.<br><span data-answer-field=\"00000000-0000-4000-8000-000000000001\" data-answer-size=\"multiline\">□</span>"
        }
      }
    },
    {
      "id": "hw-key",
      "stage": "target",
      "title": "Answer key",
      "type": "text",
      "instructions": "",
      "content": "**Answer key**\n\n1. ||on||\n2. ||for||",
      "items": [],
      "objectives": [],
      "role": "practice",
      "scope": "homework",
      "minutes": 0
    }
  ]
}
```

## exercises.example.json

```json
{
  "format": "profiprofit-exchange",
  "version": 1,
  "kind": "exercises",
  "blocks": [
    {
      "id": "sentence",
      "stage": "target",
      "type": "ranking",
      "title": "Build an answer",
      "instructions": "",
      "content": "**Put the words in the correct order.**",
      "items": [
        {
          "sentenceHint": "What time do you get up?",
          "sentenceId": "s1",
          "prompt": "I get up at seven.",
          "expected": "I get up at seven.",
          "options": [
            "I",
            "get",
            "up",
            "at",
            "seven."
          ],
          "sentenceTiles": [
            {
              "id": "t1",
              "parts": [
                "I"
              ]
            },
            {
              "id": "t2",
              "parts": [
                "get"
              ]
            },
            {
              "id": "t3",
              "parts": [
                "up"
              ]
            },
            {
              "id": "t4",
              "parts": [
                "at"
              ]
            },
            {
              "id": "t5",
              "parts": [
                "seven."
              ]
            }
          ]
        }
      ],
      "objectives": [],
      "role": "presentation",
      "scope": "reserve",
      "minutes": 3,
      "choiceMode": "sentence",
      "reserveForLesson": true,
      "hiddenFromStudent": true
    },
    {
      "id": "inline",
      "stage": "target",
      "type": "text",
      "title": "Choose a verb",
      "instructions": "",
      "content": "**Choose the correct verb.**\n\nI ⟦choice:a1⟧ breakfast.",
      "items": [
        {
          "inlineChoiceId": "a1",
          "prompt": "have",
          "options": [
            "go",
            "have"
          ],
          "expected": "have",
          "choiceAnswerIndex": 1
        }
      ],
      "objectives": [],
      "role": "presentation",
      "scope": "reserve",
      "minutes": 3,
      "choiceMode": "inline",
      "reserveForLesson": true,
      "hiddenFromStudent": true
    }
  ]
}
```

## exercise-types.example.json

```json
{
  "format": "profiprofit-exchange",
  "version": 1,
  "kind": "exercises",
  "blocks": [
    {
      "id": "reading",
      "stage": "target",
      "type": "text",
      "title": "Anna's morning",
      "instructions": "",
      "content": "**Read the text and describe your morning.**\n\nI get up at seven. I have breakfast at eight. I go to work at nine.",
      "items": [],
      "objectives": [],
      "role": "presentation",
      "scope": "lesson",
      "minutes": 3
    },
    {
      "id": "choice",
      "stage": "target",
      "type": "questions",
      "choiceMode": "single",
      "title": "Morning time",
      "instructions": "",
      "content": "**Choose the correct answer.**",
      "items": [
        {
          "prompt": "What time does Anna get up?",
          "options": [
            "At seven.",
            "At eight.",
            "At nine."
          ],
          "choiceAnswerIndices": [
            0
          ],
          "choiceAnswerIndex": 0,
          "expected": "At seven."
        }
      ],
      "objectives": [],
      "role": "practice",
      "scope": "lesson",
      "minutes": 3
    },
    {
      "id": "gap",
      "stage": "target",
      "type": "gaps",
      "choiceMode": "typed",
      "title": "Morning sentence",
      "instructions": "",
      "content": "**Type the missing word.**\n\nI have ____ at eight.",
      "items": [
        {
          "prompt": "",
          "expected": "breakfast",
          "gapSize": "short"
        }
      ],
      "objectives": [],
      "role": "practice",
      "scope": "lesson",
      "minutes": 3
    },
    {
      "id": "match",
      "stage": "target",
      "type": "matching",
      "title": "Daily phrases",
      "instructions": "",
      "content": "**Match the two parts of each phrase.**",
      "items": [
        {
          "prompt": "get",
          "expected": "up"
        },
        {
          "prompt": "go",
          "expected": "to work"
        }
      ],
      "objectives": [],
      "role": "presentation",
      "scope": "lesson",
      "minutes": 3
    },
    {
      "id": "truth",
      "stage": "target",
      "type": "true_false",
      "title": "Morning facts",
      "instructions": "",
      "content": "**Read the statement and decide whether it is true or false.**\n\nAnna gets up at seven and has breakfast at eight.",
      "items": [
        {
          "prompt": "Anna gets up at seven.",
          "expected": "True"
        }
      ],
      "objectives": [],
      "role": "presentation",
      "scope": "lesson",
      "minutes": 3
    },
    {
      "id": "plain-gap",
      "stage": "target",
      "type": "gaps",
      "title": "Morning verb",
      "instructions": "",
      "content": "**Complete the sentence with the word from the bank.**\n\nI ____ breakfast.",
      "items": [
        {
          "prompt": "",
          "expected": "have"
        }
      ],
      "objectives": [],
      "role": "presentation",
      "scope": "lesson",
      "minutes": 3
    },
    {
      "id": "order",
      "stage": "target",
      "type": "ranking",
      "title": "Morning sequence",
      "instructions": "",
      "content": "**Put the activities in chronological order.**",
      "items": [
        {
          "prompt": "Get up"
        },
        {
          "prompt": "Have breakfast"
        }
      ],
      "objectives": [],
      "role": "presentation",
      "scope": "lesson",
      "minutes": 3
    },
    {
      "id": "sentence",
      "stage": "target",
      "type": "ranking",
      "title": "Build a sentence",
      "instructions": "",
      "content": "**Put the words in the correct order.**",
      "items": [
        {
          "sentenceId": "s1",
          "prompt": "I get up at seven.",
          "expected": "I get up at seven.",
          "options": [
            "I",
            "get",
            "up",
            "at",
            "seven."
          ],
          "sentenceTiles": [
            {
              "id": "t1",
              "parts": [
                "I"
              ]
            },
            {
              "id": "t2",
              "parts": [
                "get"
              ]
            },
            {
              "id": "t3",
              "parts": [
                "up"
              ]
            },
            {
              "id": "t4",
              "parts": [
                "at"
              ]
            },
            {
              "id": "t5",
              "parts": [
                "seven."
              ]
            }
          ]
        }
      ],
      "objectives": [],
      "role": "presentation",
      "scope": "lesson",
      "minutes": 3,
      "choiceMode": "sentence"
    },
    {
      "id": "letters",
      "stage": "target",
      "type": "ranking",
      "title": "Spell the word",
      "instructions": "",
      "content": "**Put the letters in order.**",
      "items": [
        {
          "letterWordId": "w1",
          "prompt": "First word in “___ to work”",
          "expected": "go"
        }
      ],
      "objectives": [],
      "role": "presentation",
      "scope": "lesson",
      "minutes": 3,
      "choiceMode": "letters"
    },
    {
      "id": "columns",
      "stage": "target",
      "type": "text",
      "title": "Parts of speech",
      "instructions": "",
      "content": "**Sort the words by part of speech.**",
      "items": [
        {
          "columnWordId": "c1",
          "prompt": "have",
          "expected": "verbs"
        },
        {
          "columnWordId": "c2",
          "prompt": "breakfast",
          "expected": "nouns"
        }
      ],
      "objectives": [],
      "role": "presentation",
      "scope": "lesson",
      "minutes": 3,
      "choiceMode": "columns",
      "columns": [
        {
          "id": "verbs",
          "title": "Verbs"
        },
        {
          "id": "nouns",
          "title": "Nouns"
        }
      ]
    },
    {
      "id": "free-columns",
      "stage": "target",
      "type": "text",
      "title": "My morning",
      "instructions": "",
      "content": "**Sort the activities according to your preferences.**",
      "items": [
        {
          "columnWordId": "c3",
          "prompt": "Have breakfast"
        }
      ],
      "objectives": [],
      "role": "presentation",
      "scope": "lesson",
      "minutes": 3,
      "choiceMode": "free_columns",
      "columns": [
        {
          "id": "easy",
          "title": "I enjoy"
        },
        {
          "id": "hard",
          "title": "I avoid"
        }
      ]
    },
    {
      "id": "inline",
      "stage": "target",
      "type": "text",
      "title": "Choose a verb",
      "instructions": "",
      "content": "**Choose the correct verb.**\n\nI ⟦choice:a1⟧ breakfast.",
      "items": [
        {
          "inlineChoiceId": "a1",
          "prompt": "have",
          "options": [
            "go",
            "have"
          ],
          "expected": "have",
          "choiceAnswerIndex": 1
        }
      ],
      "objectives": [],
      "role": "presentation",
      "scope": "lesson",
      "minutes": 3,
      "choiceMode": "inline"
    },
    {
      "id": "gallery",
      "stage": "target",
      "type": "text",
      "title": "Morning picture",
      "instructions": "",
      "content": "**Look at the picture and describe the morning routine.**",
      "items": [],
      "objectives": [],
      "role": "presentation",
      "scope": "lesson",
      "minutes": 3,
      "choiceMode": "gallery",
      "mediaRequests": [
        {
          "id": "photo",
          "kind": "image",
          "target": "gallery",
          "name": "Morning routine photo"
        }
      ]
    },
    {
      "id": "label",
      "stage": "target",
      "type": "text",
      "title": "Label the objects",
      "instructions": "",
      "content": "**Label the objects in the picture.**",
      "items": [],
      "objectives": [],
      "role": "presentation",
      "scope": "lesson",
      "minutes": 3,
      "choiceMode": "image_labeling",
      "labelZones": [],
      "mediaRequests": [
        {
          "id": "label",
          "kind": "image",
          "target": "label",
          "name": "Bedroom illustration with a bed and a clock"
        }
      ],
      "labelPendingAnswers": [
        "bed",
        "clock"
      ]
    },
    {
      "id": "image-gap",
      "stage": "target",
      "type": "text",
      "title": "Type the labels",
      "instructions": "",
      "content": "**Type the names of the objects.**",
      "items": [],
      "objectives": [],
      "role": "presentation",
      "scope": "lesson",
      "minutes": 3,
      "choiceMode": "image_gap",
      "imageGapMode": "type",
      "labelZones": [],
      "mediaRequests": [
        {
          "id": "gap",
          "kind": "image",
          "target": "label",
          "name": "Bedroom illustration with a bed and a clock"
        }
      ],
      "labelPendingAnswers": [
        "bed",
        "clock"
      ]
    },
    {
      "id": "media",
      "stage": "target",
      "type": "video",
      "title": "Listen to Anna",
      "instructions": "",
      "content": "**Listen and say when Anna gets up.**\n\nWhen does Anna get up?",
      "items": [],
      "objectives": [],
      "role": "presentation",
      "scope": "lesson",
      "minutes": 3,
      "mediaRequests": [
        {
          "id": "audio",
          "kind": "audio",
          "target": "media",
          "name": "Morning routine recording"
        }
      ],
      "teacherNote": "Record: Hi, I'm Anna. I get up at seven every morning.\n\nAnswer: At seven."
    },
    {
      "id": "vocabulary",
      "stage": "target",
      "type": "text",
      "title": "Morning vocabulary",
      "instructions": "",
      "content": "**Read and pronounce the words.**",
      "items": [],
      "objectives": [],
      "role": "presentation",
      "scope": "lesson",
      "minutes": 3,
      "choiceMode": "vocabulary_list",
      "vocabularyWords": [
        {
          "word": "breakfast",
          "ipa": "ˈbrekfəst",
          "translation": "завтрак"
        }
      ]
    },
    {
      "id": "free-order",
      "stage": "target",
      "title": "My priorities",
      "type": "ranking",
      "instructions": "",
      "content": "**Rank the activities in your preferred order. Explain your choices.**",
      "items": [
        {
          "prompt": "Read"
        },
        {
          "prompt": "Exercise"
        },
        {
          "prompt": "Eat breakfast"
        }
      ],
      "objectives": [],
      "role": "practice",
      "scope": "lesson",
      "minutes": 3,
      "freeOrdering": true
    },
    {
      "id": "bingo",
      "stage": "target",
      "title": "Morning Bingo",
      "type": "text",
      "instructions": "",
      "content": "**Listen and mark the word you hear.**",
      "items": [],
      "objectives": [],
      "role": "practice",
      "scope": "lesson",
      "minutes": 3,
      "choiceMode": "game",
      "game": {
        "kind": "bingo",
        "pairs": [
          [
            "breakfast",
            ""
          ],
          [
            "morning",
            ""
          ],
          [
            "school",
            ""
          ],
          [
            "clock",
            ""
          ],
          [
            "bed",
            ""
          ],
          [
            "cup",
            ""
          ],
          [
            "plate",
            ""
          ],
          [
            "spoon",
            ""
          ],
          [
            "walk",
            ""
          ]
        ],
        "size": 3,
        "mode": "words",
        "goal": "line",
        "listenOnly": true,
        "lives": false
      }
    }
  ]
}
```

## exchange-v1.ai.schema.json

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "ProfiProfit Exchange v1 — strict AI authoring profile",
  "oneOf": [
    {
      "type": "object",
      "required": [
        "format",
        "version",
        "kind",
        "plan"
      ],
      "properties": {
        "format": {
          "const": "profiprofit-exchange"
        },
        "version": {
          "const": 1
        },
        "kind": {
          "const": "lesson"
        },
        "plan": {
          "$ref": "#/$defs/plan"
        }
      },
      "additionalProperties": false
    },
    {
      "type": "object",
      "required": [
        "format",
        "version",
        "kind",
        "blocks"
      ],
      "properties": {
        "format": {
          "const": "profiprofit-exchange"
        },
        "version": {
          "const": 1
        },
        "kind": {
          "const": "exercises"
        },
        "blocks": {
          "type": "array",
          "items": {
            "$ref": "#/$defs/block"
          },
          "minItems": 1
        }
      },
      "additionalProperties": false
    }
  ],
  "$defs": {
    "format": {
      "type": "object",
      "required": [
        "plain",
        "html"
      ],
      "properties": {
        "plain": {
          "type": "string"
        },
        "html": {
          "type": "string"
        }
      },
      "additionalProperties": false,
      "description": "Portable display HTML and its exact plain-text counterpart. Explicit entries take precedence over Markdown normalization; HTML is used only when plain matches the corresponding field. The application sanitizes HTML at rendering/editing."
    },
    "source": {
      "type": "object",
      "required": [
        "textbook"
      ],
      "properties": {
        "textbook": {
          "type": "string",
          "minLength": 1,
          "pattern": "\\S"
        },
        "level": {
          "type": "string"
        },
        "edition": {
          "type": "string"
        },
        "unit": {
          "type": "string"
        },
        "lesson": {
          "type": "string"
        },
        "exercise": {
          "type": "string"
        },
        "page": {
          "type": "string"
        },
        "track": {
          "type": "string"
        }
      },
      "additionalProperties": {
        "type": "string"
      }
    },
    "request": {
      "type": "object",
      "required": [
        "id",
        "kind",
        "name",
        "target"
      ],
      "properties": {
        "id": {
          "type": "string",
          "minLength": 1,
          "pattern": "\\S"
        },
        "kind": {
          "enum": [
            "image",
            "audio",
            "video"
          ]
        },
        "name": {
          "type": "string",
          "minLength": 1,
          "pattern": "\\S"
        },
        "target": {
          "enum": [
            "gallery",
            "label",
            "inline",
            "media"
          ]
        },
        "source": {
          "$ref": "#/$defs/source"
        },
        "caption": {
          "type": "string"
        },
        "widthPercent": {
          "type": "number",
          "minimum": 30,
          "maximum": 100,
          "description": "Width relative to the gallery container. Valid only for gallery image requests."
        }
      },
      "additionalProperties": false,
      "allOf": [
        {
          "if": {
            "properties": {
              "kind": {
                "const": "image"
              }
            }
          },
          "then": {
            "properties": {
              "target": {
                "enum": [
                  "gallery",
                  "label",
                  "inline"
                ]
              }
            }
          },
          "else": {
            "properties": {
              "target": {
                "const": "media"
              }
            }
          }
        },
        {
          "if": {
            "required": [
              "widthPercent"
            ],
            "properties": {
              "widthPercent": {}
            }
          },
          "then": {
            "properties": {
              "target": {
                "const": "gallery"
              }
            }
          }
        },
        {
          "if": {
            "required": [
              "target"
            ],
            "properties": {
              "target": {
                "const": "inline"
              }
            }
          },
          "then": {
            "properties": {
              "id": {
                "pattern": "^[a-fA-F0-9-]{36}$"
              }
            }
          }
        }
      ]
    },
    "item": {
      "type": "object",
      "required": [
        "prompt"
      ],
      "properties": {
        "prompt": {
          "type": "string"
        },
        "expected": {
          "type": "string"
        },
        "options": {
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        "choiceAnswerIndex": {
          "type": "integer",
          "minimum": 0
        },
        "choiceAnswerIndices": {
          "type": "array",
          "items": {
            "type": "integer",
            "minimum": 0
          },
          "uniqueItems": true
        },
        "gapSize": {
          "enum": [
            "short",
            "long",
            "multiline"
          ]
        },
        "editorFormatting": {
          "type": "object",
          "description": "Keys prompt and expected for visible Matching cards, prompt for supported labels/hints, option:<zero-based index> for choices, bank for Gap Fill display. Keep canonical answer keys literal.",
          "additionalProperties": {
            "$ref": "#/$defs/format"
          }
        },
        "inlineChoiceId": {
          "type": "string",
          "pattern": "^[a-f0-9-]+$"
        },
        "columnWordId": {
          "type": "string",
          "minLength": 1,
          "pattern": "\\S"
        },
        "letterWordId": {
          "type": "string",
          "minLength": 1,
          "pattern": "\\S"
        },
        "sentenceHint": {"type":"string","minLength":1},
        "sentenceId": {
          "type": "string",
          "minLength": 1,
          "pattern": "\\S"
        },
        "sentenceTiles": {
          "type": "array",
          "items": {
            "type": "object",
            "required": [
              "id",
              "parts"
            ],
            "properties": {
              "id": {
                "type": "string",
                "minLength": 1,
                "pattern": "\\S"
              },
              "parts": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "editorFormatting": {
                "type": "object",
                "description": "Key text; plain must equal parts joined by a single space.",
                "additionalProperties": {
                  "$ref": "#/$defs/format"
                }
              }
            },
            "additionalProperties": false
          }
        },
        "hintIcon": {
          "type": "string",
          "minLength": 1
        }
      },
      "additionalProperties": false
    },
    "stage": {
      "type": "object",
      "required": [
        "id",
        "name",
        "purpose",
        "notes",
        "minutes",
        "reflection",
        "homework"
      ],
      "properties": {
        "id": {
          "type": "string",
          "minLength": 1,
          "pattern": "\\S"
        },
        "name": {
          "type": "string"
        },
        "purpose": {
          "type": "string"
        },
        "notes": {
          "type": "string"
        },
        "minutes": {
          "type": "number",
          "minimum": 0
        },
        "reflection": {
          "type": "boolean"
        },
        "homework": {
          "type": "boolean"
        }
      },
      "additionalProperties": false
    },
    "objective": {
      "type": "object",
      "required": [
        "id",
        "text",
        "criterion"
      ],
      "properties": {
        "id": {
          "type": "string",
          "minLength": 1,
          "pattern": "\\S"
        },
        "text": {
          "type": "string"
        },
        "criterion": {
          "type": "string"
        }
      },
      "additionalProperties": false
    },
    "block": {
      "type": "object",
      "required": [
        "id",
        "stage",
        "title",
        "type",
        "instructions",
        "content",
        "items",
        "objectives",
        "role",
        "scope",
        "minutes"
      ],
      "properties": {
        "id": {
          "type": "string",
          "minLength": 1,
          "pattern": "\\S"
        },
        "stage": {
          "type": "string"
        },
        "title": {
          "type": "string"
        },
        "type": {
          "enum": [
            "text",
            "questions",
            "matching",
            "true_false",
            "gaps",
            "video",
            "ranking"
          ]
        },
        "instructions": {
          "const": ""
        },
        "content": {
          "type": "string",
          "description": "Exercise body: supported Markdown subset or plain text with explicit editorFormatting.content. Preserve interactive markers."
        },
        "items": {
          "type": "array",
          "items": {
            "$ref": "#/$defs/item"
          }
        },
        "objectives": {
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        "role": {
          "enum": [
            "presentation",
            "practice",
            "assessment"
          ]
        },
        "scope": {
          "enum": [
            "lesson",
            "homework",
            "reserve"
          ]
        },
        "minutes": {
          "type": "number",
          "minimum": 0
        },
        "choiceMode": {
          "enum": [
            "inline",
            "columns",
            "free_columns",
            "gallery",
            "image_labeling",
            "image_gap",
            "vocabulary_list",
            "single",
            "typed",
            "sentence",
            "letters",
            "game"
          ]
        },
        "teacherNote": {
          "type": "string",
          "description": "Teacher-only note, Markdown or explicit rich text. No private student data, inline media or interactive answer fields."
        },
        "hiddenFromStudent": {
          "type": "boolean"
        },
        "joinPrevious": {
          "type": "boolean"
        },
        "freeOrdering": {
          "type": "boolean"
        },
        "editorFormatting": {
          "type": "object",
          "description": "Keys content, instructions, teacherNote; distractor:<zero-based index> for image distractors. Teacher notes are private authoring data, not student payload.",
          "additionalProperties": {
            "$ref": "#/$defs/format"
          }
        },
        "columns": {
          "type": "array",
          "items": {
            "type": "object",
            "required": [
              "id",
              "title"
            ],
            "properties": {
              "id": {
                "type": "string",
                "minLength": 1,
                "pattern": "\\S"
              },
              "title": {
                "type": "string"
              },
              "editorFormatting": {
                "type": "object",
                "description": "Key title; plain must equal column title.",
                "additionalProperties": {
                  "$ref": "#/$defs/format"
                }
              }
            },
            "additionalProperties": false
          }
        },
        "labelZones": {
          "type": "array",
          "items": {
            "type": "object",
            "required": [
              "id",
              "answer",
              "x",
              "y",
              "w",
              "h"
            ],
            "properties": {
              "id": {
                "type": "string",
                "minLength": 1,
                "pattern": "\\S"
              },
              "answer": {
                "type": "string"
              },
              "x": {
                "type": "number",
                "minimum": 0,
                "maximum": 100.000001
              },
              "y": {
                "type": "number",
                "minimum": 0,
                "maximum": 100.000001
              },
              "w": {
                "type": "number",
                "minimum": 0,
                "maximum": 100.000001,
                "exclusiveMinimum": 0
              },
              "h": {
                "type": "number",
                "minimum": 0,
                "maximum": 100.000001,
                "exclusiveMinimum": 0
              },
              "shape": {
                "enum": [
                  "rectangle",
                  "oval"
                ]
              },
              "editorFormatting": {
                "type": "object",
                "description": "Key bank; plain must equal trimmed answer for Image Labelling.",
                "additionalProperties": {
                  "$ref": "#/$defs/format"
                }
              }
            },
            "additionalProperties": false,
            "description": "Percent coordinates. Import also checks x+w and y+h against 100.000001."
          }
        },
        "labelDistractors": {
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        "imageGapMode": {
          "const": "type"
        },
        "vocabularyWords": {
          "type": "array",
          "items": {
            "type": "object",
            "required": [
              "word",
              "ipa",
              "translation"
            ],
            "properties": {
              "word": {
                "type": "string"
              },
              "ipa": {
                "type": "string"
              },
              "translation": {
                "type": "string"
              }
            },
            "additionalProperties": false
          }
        },
        "wordsPerColumn": {
          "description": "Editor layout metadata, normally a number. Runtime does not enforce this metadata field."
        },
        "mediaRequests": {
          "type": "array",
          "items": {
            "$ref": "#/$defs/request"
          }
        },
        "mediaLinks": {
          "type": "array",
          "items": {
            "type": "object",
            "required": [
              "id",
              "videoId",
              "caption"
            ],
            "properties": {
              "id": {
                "type": "string",
                "minLength": 1,
                "pattern": "\\S"
              },
              "videoId": {
                "type": "string",
                "pattern": "^[A-Za-z0-9_-]{11}$"
              },
              "caption": {
                "type": "string"
              }
            },
            "additionalProperties": false
          }
        },
        "externalMedia": {
          "type": "array",
          "items": {
            "type": "object",
            "required": [
              "id",
              "url",
              "kind",
              "caption"
            ],
            "properties": {
              "id": {
                "type": "string",
                "minLength": 1,
                "pattern": "\\S"
              },
              "url": {
                "type": "string",
                "pattern": "^\\s*[hH][tT][tT][pP][sS]:",
                "description": "Import requires a parseable HTTPS URL without embedded credentials."
              },
              "kind": {
                "enum": [
                  "audio",
                  "video"
                ]
              },
              "caption": {
                "type": "string"
              }
            },
            "additionalProperties": false
          }
        },
        "labelPendingAnswers": {
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        "mediaContentIsText": {
          "type": "boolean"
        },
        "galleryLayout": {
          "description": "Editor layout: carousel or vertical. Optional legacy metadata; runtime does not currently enforce the enum."
        },
        "labelImageWidth": {
          "description": "Editor width in percent, normally 30–100; optional legacy metadata, clamped in rendering."
        },
        "reserveForLesson": {
          "type": "boolean"
        },
        "game": {
          "type": "object",
          "required": [
            "kind",
            "pairs",
            "size",
            "mode",
            "goal",
            "listenOnly"
          ],
          "additionalProperties": false,
          "properties": {
            "kind": {
              "const": "bingo"
            },
            "pairs": {
              "type": "array",
              "minItems": 9,
              "maxItems": 100,
              "items": {
                "type": "array",
                "minItems": 2,
                "maxItems": 2,
                "items": {
                  "type": "string",
                  "maxLength": 512
                }
              }
            },
            "size": {
              "enum": [
                3,
                4,
                5
              ]
            },
            "mode": {
              "enum": [
                "words",
                "pictures"
              ]
            },
            "goal": {
              "enum": [
                "line",
                "full"
              ]
            },
            "listenOnly": {
              "type": "boolean"
            },
            "lives": {
              "type": "boolean"
            }
          }
        }
      },
      "additionalProperties": false,
      "allOf": [
        {
          "if": {
            "properties": {
              "type": {
                "const": "text"
              }
            },
            "required": [
              "type",
              "choiceMode"
            ]
          },
          "then": {
            "properties": {
              "choiceMode": {
                "enum": [
                  "inline",
                  "columns",
                  "free_columns",
                  "gallery",
                  "image_labeling",
                  "image_gap",
                  "vocabulary_list",
                  "game"
                ]
              }
            }
          }
        },
        {
          "if": {
            "properties": {
              "type": {
                "const": "questions"
              }
            },
            "required": [
              "type",
              "choiceMode"
            ]
          },
          "then": {
            "properties": {
              "choiceMode": {
                "enum": [
                  "single"
                ]
              }
            }
          }
        },
        {
          "if": {
            "properties": {
              "type": {
                "const": "gaps"
              }
            },
            "required": [
              "type",
              "choiceMode"
            ]
          },
          "then": {
            "properties": {
              "choiceMode": {
                "enum": [
                  "typed"
                ]
              }
            }
          }
        },
        {
          "if": {
            "properties": {
              "type": {
                "const": "ranking"
              }
            },
            "required": [
              "type",
              "choiceMode"
            ]
          },
          "then": {
            "properties": {
              "choiceMode": {
                "enum": [
                  "sentence",
                  "letters"
                ]
              }
            }
          }
        },
        {
          "if": {
            "required": [
              "choiceMode"
            ]
          },
          "then": {
            "properties": {
              "type": {
                "enum": [
                  "text",
                  "questions",
                  "gaps",
                  "ranking"
                ]
              }
            }
          }
        },
        {
          "properties": {
            "mediaRequests": {
              "contains": {
                "properties": {
                  "target": {
                    "const": "gallery"
                  }
                },
                "required": [
                  "target"
                ]
              },
              "minContains": 0,
              "maxContains": 30
            }
          }
        },
        {
          "properties": {
            "mediaRequests": {
              "contains": {
                "properties": {
                  "target": {
                    "const": "label"
                  }
                },
                "required": [
                  "target"
                ]
              },
              "minContains": 0,
              "maxContains": 1
            }
          }
        },
        {
          "properties": {
            "mediaRequests": {
              "contains": {
                "properties": {
                  "target": {
                    "const": "media"
                  }
                },
                "required": [
                  "target"
                ]
              },
              "minContains": 0,
              "maxContains": 20
            }
          }
        },
        {
          "if": {
            "required": [
              "mediaRequests"
            ],
            "properties": {
              "mediaRequests": {
                "contains": {
                  "required": [
                    "target"
                  ],
                  "properties": {
                    "target": {
                      "const": "gallery"
                    }
                  }
                }
              }
            }
          },
          "then": {
            "required": [
              "choiceMode"
            ],
            "properties": {
              "choiceMode": {
                "const": "gallery"
              }
            }
          }
        },
        {
          "if": {
            "required": [
              "mediaRequests"
            ],
            "properties": {
              "mediaRequests": {
                "contains": {
                  "required": [
                    "target"
                  ],
                  "properties": {
                    "target": {
                      "const": "label"
                    }
                  }
                }
              }
            }
          },
          "then": {
            "required": [
              "choiceMode"
            ],
            "properties": {
              "choiceMode": {
                "enum": [
                  "image_labeling",
                  "image_gap"
                ]
              }
            }
          }
        },
        {
          "if": {
            "required": [
              "mediaRequests"
            ],
            "properties": {
              "mediaRequests": {
                "contains": {
                  "required": [
                    "target"
                  ],
                  "properties": {
                    "target": {
                      "const": "media"
                    }
                  }
                }
              }
            }
          },
          "then": {
            "required": [
              "type"
            ],
            "properties": {
              "type": {
                "const": "video"
              }
            }
          }
        },
        {
          "if": {
            "properties": {
              "type": {
                "const": "questions"
              }
            }
          },
          "then": {
            "required": [
              "choiceMode"
            ],
            "properties": {
              "choiceMode": {
                "const": "single"
              }
            }
          }
        },
        {
          "if": {
            "required": [
              "choiceMode"
            ],
            "properties": {
              "choiceMode": {
                "const": "game"
              }
            }
          },
          "then": {
            "required": [
              "game"
            ]
          },
          "else": {
            "not": {
              "required": [
                "game"
              ]
            }
          }
        },
        {
          "if": {
            "properties": {
              "scope": {
                "const": "reserve"
              }
            }
          },
          "then": {
            "required": [
              "reserveForLesson",
              "hiddenFromStudent"
            ],
            "properties": {
              "reserveForLesson": {
                "const": true
              },
              "hiddenFromStudent": {
                "const": true
              }
            }
          },
          "else": {
            "properties": {
              "reserveForLesson": {
                "const": false
              }
            }
          }
        }
      ]
    },
    "plan": {
      "type": "object",
      "required": [
        "schemaVersion",
        "title",
        "cefr",
        "age",
        "duration",
        "framework",
        "vocabulary",
        "grammar",
        "outcomes",
        "objectives",
        "stages",
        "blocks",
        "topicTags"
      ],
      "properties": {
        "schemaVersion": {
          "const": 1
        },
        "title": {
          "type": "string",
          "minLength": 1,
          "pattern": "\\S"
        },
        "cefr": {
          "type": "string"
        },
        "age": {
          "type": "string"
        },
        "duration": {
          "type": "number",
          "minimum": 0,
          "description": "Total main lesson minutes; generation must reconcile lesson block and stage timing. Homework and reserve are excluded; runtime validates nonnegative numbers but not sums."
        },
        "framework": {
          "enum": [
            "PPP",
            "TTT",
            "TBL",
            "Guided Discovery",
            "Custom"
          ]
        },
        "vocabulary": {
          "type": "string",
          "description": "Generation convention: 2–5 relevant English vocabulary tags, one per line."
        },
        "grammar": {
          "type": "string",
          "description": "Generation convention: 2–5 relevant English grammar tags, one per line."
        },
        "outcomes": {
          "type": "string"
        },
        "objectives": {
          "type": "array",
          "items": {
            "$ref": "#/$defs/objective"
          }
        },
        "stages": {
          "type": "array",
          "items": {
            "$ref": "#/$defs/stage"
          }
        },
        "blocks": {
          "type": "array",
          "items": {
            "$ref": "#/$defs/block"
          }
        },
        "source": {
          "type": "string"
        },
        "readiness": {
          "enum": [
            "draft",
            "ready"
          ]
        },
        "topicTags": {
          "type": "array",
          "minItems": 2,
          "maxItems": 5,
          "uniqueItems": true,
          "items": {
            "type": "string",
            "minLength": 1
          }
        }
      },
      "additionalProperties": false
    }
  },
  "description": "Local generation profile, not the runtime compatibility schema. Base: c9e39bc. Additional semantic checks: validate.py."
}
```

<!-- generation-contract b5c06d7b5e8f8a28c59ce7125e48ed3b61a2c1cff2d1b601d02e16cc6409a51e -->
