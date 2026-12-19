# Генерация уроков для ProfiProfit — Exchange v1

## Для ChatGPT, Gemini, Claude и DeepSeek

Верни один валидный JSON. Если не хватает медиа, сформируй mediaRequests. Используй только 17 типов из меню и 19 вариантов ниже. Названия интерфейса не подставляй в type. При отсутствии choiceMode пропускай поле целиком. Обсуждение и письменное задание можно описать в Text / Reading. Не включай профили, имена реальных учеников, заметки урока, историю ответов, идентификаторы аккаунтов, ссылки с авторизацией или приватные материалы.

## Как выбрать файл

- Для Import Lesson верни kind = "lesson". Домашняя секция получает homework = true, minutes = 0, блоки получают scope = "homework".
- Для Import Exercises верни kind = "exercises". Один блок тоже помести в массив blocks. Для отдельной домашней работы выбери в интерфейсе секцию Homework. Целевая секция задаёт область импорта.
- Резерв импортируй в обычную секцию. У каждого резервного блока обязательны scope = "reserve", hiddenFromStudent = true и reserveForLesson = true.
- У Game задай choiceMode = "game" и game.kind = "bingo". Укажи size 3, 4 или 5, goal "line" или "full", mode "words" или "pictures", listenOnly boolean. В pairs от size² до 100 пар [слово, картинка]. Слова уникальны без учёта регистра, в режиме pictures второе значение непустое.
- Для Build a Sentence используй sentenceHint только как отдельный вопрос к ответу. В options храни тексты плиток в верном порядке. В prompt и expected запиши тот же ответ целиком. Не копируй его в content.
- Для Image Gap Fill задай imageGapMode = "type". Для обоих текстовых форматов с пропусками не задавай options.

Подготовь готовый к импорту файл JSON ProfiProfit Exchange v1. Для одного упражнения используй blocks длиной 1, даже если в нём несколько вопросов. Учитывай тему, уровень, возрастную группу, цели и темп, если эти сведения предоставлены. Не добавляй вымышленные сведения о реально существующих учебниках, видео или ученике.

### Структура

- Один JSON-объект: format = "profiprofit-exchange", version = 1, kind = "lesson" для целого урока (plan) или "exercises" для набора (blocks).
- Используй только предусмотренные схемой type и choiceMode. Не подменяй типы названиями из интерфейса и не создавай новую версию Exchange.
- Полный урок: schemaVersion = 1, title, cefr, age, duration, framework, vocabulary, grammar, topicTags, outcomes, objectives, stages, blocks. readiness = "draft" допустим.
- Каждый этап и блок имеет уникальный ID; stage и objectives ссылаются на существующие объекты. Сохраняй порядок массивов. Внутренние ID карточек и зон уникальны в соответствующем блоке.
- В каждом блоке заполни обязательные поля, в том числе instructions, content, items (пустой массив, если не нужен), role, scope, minutes. Не генерируй служебные поля аккаунта, ответы ученика, typeConversionBackups или данные публикации.

### Методические секции и время

Используй названия секций Warm-up / Lead-in, Presentation, Controlled Practice, Freer Practice / Production, Review / Consolidation, Cool-down / Wrap-up, Homework. Секции можно повторять и переставлять по методической цели. Названия отдельных активностей — title блока, не новые секции.

По умолчанию урок 60 минут, если длительность не задана. Заполняй plan.duration, stages[].minutes, blocks[].minutes. Сумма времени основных упражнений (scope = lesson) каждой секции равна её времени; сумма основных секций равна длительности урока. Домашние и резервные упражнения не входят в основной тайминг. Учитывай время на инструкции, обсуждение, произношение и исправление ошибок. Не добавляй новые поля тайминга.

Теги: 2–5 релевантных английских тегов в каждой группе. grammar и vocabulary — строки с одним тегом на строку через \n; topicTags — массив строк. По возможности используй ранее согласованные теги.

### Форматирование

- title — короткое название задания, обычный текст. Инструкцию ученику или заголовок задания внутри упражнения пиши **жирным Markdown** в начале content (например, `**Choose the correct option.**`), затем основной текст через пустую строку. В Text / Reading, Inline Choice, Gap Fill (Text) и Type the Missing Word это основной текстовый редактор; в остальных типах — Add text. Не создавай отдельное поле для инструкции или подзаголовка. instructions оставляй пустой строкой для совместимости Exchange v1. Для Gap Fill, Type the Missing Word и Inline Choice также помещай инструкцию в начало content перед интерактивным текстом; не добавляй в саму инструкцию синтаксис пропусков или вариантов ответа. Не дублируй инструкцию в title и content.
- content — сам материал, teacherNote — подсказки преподавателю, ключи для обсуждения и методические рекомендации. Не переноси приватное содержимое в ученические поля.
- Для content, instructions, teacherNote предпочитай простой Markdown: **bold**, *italic*, __underline__, ~~strike~~, ==highlight==, ||spoiler||, ***bold italic***, заголовки #/##/###, списки, цитаты, разделители, HTTP(S)-ссылки, таблицы с внешними вертикальными чертами, inline code, закрытые блоки кода, статический чек-лист. Поддерживается отдельная прямоугольная TSV-таблица.
- Для сложного оформления используй editorFormatting с точным plain и безопасным html. Явная запись имеет приоритет; поле должно содержать ровно plain, без Markdown-маркеров. Используй H1/H2/H3, span с разрешённым color/background-color, SUP/SUB, таблицы, выноски, спойлеры и поля ответа по справочнику. Не используй MARK, произвольные размеры шрифта, скрипты, iframe или raw img.
- Для интерактивных карточек используй только простое inline-оформление. Ключи форматов: prompt, expected (только правая карточка Matching), option:N (вариант Multiple Choice/Inline Choice), bank (слово Gap Fill или зона изображения), text (sentenceTiles), title (columns), distractor:N (на уровне блока). Сохраняй точное соответствие plain видимому тексту. Варианты ответа индексируются с нуля.
- Markdown автоматически нормализуется в видимых полях Multiple Choice, True/False, Matching, Ordering, Columns/Free Columns и подсказках Build a Word; для Inline Choice — только при разрешимом исходном ключе. Для остальных форматов карточек используй явный HTML. Не используй спойлеры, ссылки и ответные поля внутри карточек. Сами ключи, parts, ID и текстовые ответы остаются обычным текстом.
- Спойлер — раскрываемая подсказка, а не защита приватных данных. Teacher Notes — только текстовое форматирование, без изображений и интерактивных ответных полей. Используй teacherNote для методики, не для персональных данных.

### Интерактивные упражнения и медиа

- Gap Fill и Type the Missing Word в JSON: один ____ на каждый items[].expected в исходном порядке. Typed Gap: choiceMode = "typed"; gapSize = short/long/multiline. Не ставь **answer** в content вместо пропуска: такой синтаксис предназначен только для Bulk Edit.
- Multiple Choice: type = "questions", choiceMode = "single"; choiceAnswerIndices — массив исходных индексов верных вариантов (даже при нескольких ответах). При одном ключе также choiceAnswerIndex и expected. При нескольких не добавляй одиночный ключ.
- Inline Choice: type = "text", choiceMode = "inline"; в content маркеры ⟦choice:a1⟧ и т. п., каждый ровно один раз; у соответствующего item — inlineChoiceId, options, choiceAnswerIndex, expected. Не используй Bulk Edit синтаксис [opt1 | *correct | opt3] в JSON.
- Matching: prompt и expected — две видимые стороны пары. True/False: expected = "True" или "False". Ordering: items в правильном порядке; freeOrdering = true только для свободной последовательности.
- Build a Sentence: sentenceId, sentenceTiles с id и parts, prompt/expected/options согласованы с плитками. Build a Word: letterWordId, обычный текст слова в expected, подсказка в prompt. Для обоих типов optional `hintIcon` (один Unicode-эмодзи, например `📺`) на уровне item: показывается рядом с номером задания, не входит в ответ, prompt, expected или parts.
- Грамматические схемы: в `editorFormatting` используй `<span data-grammar-role="question" data-grammar-box="true">What / When / Where</span>`. Роли `question`, `auxiliary`, `subject`, `verb`, `object`, `other` определяют фиксированный цвет, адаптированный к теме; `data-grammar-box="true"` добавляет рамку, без него остаётся цветной текст. Разделяй части схемы обычными пробелами, `plain` должен совпадать с текстом. Произвольные CSS-рамки и размеры не поддерживаются.
- Columns: columns с id/title, items с columnWordId/prompt/expected (ID колонки). В free_columns нет проверяемой привязки.
- Vocabulary List: vocabularyWords с word, ipa, translation. Не вставляй Markdown в эти поля. Используй IPA и нужный вариант произношения.
- Если нужен аудио/видео материал, используй реально предоставленный источник или проверенную ссылку. Если файла нет — mediaRequests с id, kind, target, name, при наличии caption/source. Для самостоятельно записываемого аудио дай сценарий в Teacher Notes. Не выдавай запрос на файл за уже готовый медиафайл.
- Для галерей и Image Labelling/Image Gap используй mediaRequests. При неизвестной геометрии оставляй labelZones пустым и перечисляй известные ответы в labelPendingAnswers. Не угадывай координаты. Для Image Gap альтернативы через | в обычном тексте.
- Для изображения внутри текста — явный HTML-маркер data-mec-image с UUID, совпадающий с mediaRequests[].id (target inline). Не генерируй Base64, storagePath, подписанные URL, токены или ссылки GIPHY без реального источника.
- Сохраняй размеры, координаты, форму зон, порядок карточек и правильные ключи. Для готовых материалов не используй QA-плейсхолдеры.

### Финальная проверка

Перед выдачей проверь валидность JSON, все обязательные поля, ссылки между объектами, тайминг, теги, количество пропусков, индексы правильных вариантов, соответствие plain/html, наличие реальных медиа либо явных запросов на них. Верни целый JSON-файл, не частичный фрагмент и не Markdown-обёртку. Укажи отдельно, какие файлы предстоит прикрепить, если такие есть.


## Допустимые варианты

| Меню | type | choiceMode | ID примера или флаг |
|---|---|---|---|
| Text / Reading | text | — | reading |
| Multiple Choice | questions | single | choice |
| Type the Missing Word | gaps | typed | gap |
| Matching | matching | — | match |
| True / False | true_false | — | truth |
| Gap Fill (Text) | gaps | — | plain-gap |
| Ordering | ranking | — | order |
| Build a Sentence | ranking | sentence | sentence |
| Build a Word | ranking | letters | letters |
| Sort into Columns | text | columns | columns |
| Sort into Columns (free) | text | free_columns | free-columns |
| Inline Choice | text | inline | inline |
| Image / Gallery | text | gallery | gallery |
| Image Labeling | text | image_labeling | label |
| Image Gap Fill | text | image_gap | image-gap |
| Media / YouTube | video | — | media |
| Vocabulary List | text | vocabulary_list | vocabulary |
| Ordering (free) | ranking | — | freeOrdering = true |
| Game | text | game | bingo |

## Эталоны

Для нового материала замени тексты, ключи и ID согласованно. set.json показывает все варианты, включая запросы на прикрепление медиа. Координаты зон зависят от выбранного изображения. single.json содержит одно упражнение. При импорте homework.json выбери домашнюю секцию, для reserve.json выбери обычную.

Проверь JSON по schema.json (Draft 2020-12), затем выполни дополнительные проверки командой `node validate.mjs file.json` в Node.js 24. Заверши проверкой в окне импорта. Если выполнить проверку невозможно, сообщи об этом отдельно от JSON.

### examples/lesson.json

```json
{"format":"profiprofit-exchange","version":1,"kind":"lesson","plan":{"schemaVersion":1,"title":"My Morning Routine","cefr":"A1","age":"Adults","duration":30,"framework":"Custom","vocabulary":"morning activities\nmeals","grammar":"present simple\nprepositions of time","outcomes":"Describe a morning routine in three short sentences.","objectives":[{"id":"obj-1","text":"Describe a morning routine.","criterion":"Say three sentences about morning activities and give a time for at least one."}],"stages":[{"id":"intro","name":"Introduction","purpose":"Read a model.","minutes":5,"notes":"","reflection":false,"homework":false},{"id":"practice","name":"Practice","purpose":"Check times and verbs.","minutes":15,"notes":"","reflection":false,"homework":false},{"id":"finish","name":"Review and reflection","purpose":"Reconstruct the routine.","minutes":10,"notes":"","reflection":true,"homework":false},{"id":"homework","name":"Homework","purpose":"Review verb phrases.","minutes":0,"notes":"","reflection":false,"homework":true}],"blocks":[{"id":"reading","stage":"intro","type":"text","title":"Morning routine","instructions":"","content":"I get up at seven. I have breakfast at eight. I go to work at nine.","editorFormatting":{"content":{"plain":"I get up at seven. I have breakfast at eight. I go to work at nine.","html":"I <strong>get up</strong> at seven. I <strong>have breakfast</strong> at eight. I <strong>go to work</strong> at nine."}},"items":[],"objectives":["obj-1"],"role":"practice","scope":"lesson","minutes":5},{"id":"choice","stage":"practice","type":"questions","choiceMode":"single","title":"Check the text","instructions":"","content":"","items":[{"prompt":"What time does Anna get up?","options":["At seven.","At eight.","At nine."],"choiceAnswerIndices":[0],"choiceAnswerIndex":0,"expected":"At seven."}],"objectives":["obj-1"],"role":"practice","scope":"lesson","minutes":5},{"id":"gap","stage":"practice","type":"gaps","choiceMode":"typed","title":"Type the missing word","instructions":"","content":"I have ____ at eight.","items":[{"prompt":"breakfast","expected":"breakfast"}],"objectives":["obj-1"],"role":"practice","scope":"lesson","minutes":10},{"id":"sentence","stage":"finish","type":"ranking","title":"Build an answer","instructions":"","content":"","items":[{"sentenceId":"s1","prompt":"I get up.","expected":"I get up.","options":["I","get up."],"sentenceTiles":[{"id":"t1","parts":["I"]},{"id":"t2","parts":["get","up."]}],"sentenceHint":"What do you do first?"}],"objectives":["obj-1"],"role":"practice","scope":"lesson","minutes":5,"choiceMode":"sentence"},{"id":"order","stage":"finish","type":"ranking","title":"Order the activities by time","instructions":"","content":"","items":[{"prompt":"Get up"},{"prompt":"Have breakfast"}],"objectives":["obj-1"],"role":"practice","scope":"lesson","minutes":5},{"id":"match","stage":"homework","type":"matching","title":"Match the phrases","instructions":"","content":"","items":[{"prompt":"get","expected":"up"},{"prompt":"go","expected":"to work"}],"objectives":["obj-1"],"role":"practice","scope":"homework","minutes":0}],"topicTags":["daily routines","time"]}}
```

### examples/homework.json

```json
{"format":"profiprofit-exchange","version":1,"kind":"exercises","blocks":[{"id":"gap","stage":"homework","type":"gaps","choiceMode":"typed","title":"Type the missing word","instructions":"","content":"I have ____ at eight.","items":[{"prompt":"breakfast","expected":"breakfast"}],"objectives":[],"role":"practice","scope":"homework","minutes":0},{"id":"order","stage":"homework","type":"ranking","title":"Order the activities by time","instructions":"","content":"","items":[{"prompt":"Get up"},{"prompt":"Have breakfast"}],"objectives":[],"role":"practice","scope":"homework","minutes":0}]}
```

### examples/single.json

```json
{"format":"profiprofit-exchange","version":1,"kind":"exercises","blocks":[{"id":"sentence","stage":"practice","type":"ranking","title":"Build an answer","instructions":"","content":"","items":[{"sentenceId":"s1","prompt":"I get up.","expected":"I get up.","options":["I","get up."],"sentenceTiles":[{"id":"t1","parts":["I"]},{"id":"t2","parts":["get","up."]}],"sentenceHint":"What do you do first?"}],"objectives":[],"role":"practice","scope":"lesson","minutes":0,"choiceMode":"sentence"}]}
```

### examples/reserve.json

```json
{"format":"profiprofit-exchange","version":1,"kind":"exercises","blocks":[{"id":"match","stage":"practice","type":"matching","title":"Match the phrases","instructions":"","content":"","items":[{"prompt":"get","expected":"up"},{"prompt":"go","expected":"to work"}],"objectives":[],"role":"practice","scope":"reserve","minutes":0,"hiddenFromStudent":true,"reserveForLesson":true},{"id":"letters","stage":"practice","type":"ranking","title":"Build a word","instructions":"","content":"","items":[{"letterWordId":"w1","prompt":"First word in “___ to work”","expected":"go"}],"objectives":[],"role":"practice","scope":"reserve","minutes":0,"choiceMode":"letters","hiddenFromStudent":true,"reserveForLesson":true}]}
```

### examples/set.json

```json
{"format":"profiprofit-exchange","version":1,"kind":"exercises","blocks":[{"id":"reading","stage":"practice","type":"text","title":"Morning routine","instructions":"","content":"I get up at seven. I have breakfast at eight. I go to work at nine.","editorFormatting":{"content":{"plain":"I get up at seven. I have breakfast at eight. I go to work at nine.","html":"I <strong>get up</strong> at seven. I <strong>have breakfast</strong> at eight. I <strong>go to work</strong> at nine."}},"items":[],"objectives":[],"role":"practice","scope":"lesson","minutes":0},{"id":"choice","stage":"practice","type":"questions","choiceMode":"single","title":"Check the text","instructions":"","content":"","items":[{"prompt":"What time does Anna get up?","options":["At seven.","At eight.","At nine."],"choiceAnswerIndices":[0],"choiceAnswerIndex":0,"expected":"At seven."}],"objectives":[],"role":"practice","scope":"lesson","minutes":0},{"id":"gap","stage":"practice","type":"gaps","choiceMode":"typed","title":"Type the missing word","instructions":"","content":"I have ____ at eight.","items":[{"prompt":"breakfast","expected":"breakfast"}],"objectives":[],"role":"practice","scope":"lesson","minutes":0},{"id":"match","stage":"practice","type":"matching","title":"Match the phrases","instructions":"","content":"","items":[{"prompt":"get","expected":"up"},{"prompt":"go","expected":"to work"}],"objectives":[],"role":"practice","scope":"lesson","minutes":0},{"id":"truth","stage":"practice","type":"true_false","title":"Check the statement","instructions":"","content":"","items":[{"prompt":"I get up at seven.","expected":"True"}],"objectives":[],"role":"practice","scope":"lesson","minutes":0},{"id":"plain-gap","stage":"practice","type":"gaps","title":"Fill the gap","instructions":"","content":"I ____ breakfast.","items":[{"prompt":"have","expected":"have"}],"objectives":[],"role":"practice","scope":"lesson","minutes":0},{"id":"order","stage":"practice","type":"ranking","title":"Order the activities by time","instructions":"","content":"","items":[{"prompt":"Get up"},{"prompt":"Have breakfast"}],"objectives":[],"role":"practice","scope":"lesson","minutes":0},{"id":"sentence","stage":"practice","type":"ranking","title":"Build an answer","instructions":"","content":"","items":[{"sentenceId":"s1","prompt":"I get up.","expected":"I get up.","options":["I","get up."],"sentenceTiles":[{"id":"t1","parts":["I"]},{"id":"t2","parts":["get","up."]}],"sentenceHint":"What do you do first?"}],"objectives":[],"role":"practice","scope":"lesson","minutes":0,"choiceMode":"sentence"},{"id":"letters","stage":"practice","type":"ranking","title":"Build a word","instructions":"","content":"","items":[{"letterWordId":"w1","prompt":"First word in “___ to work”","expected":"go"}],"objectives":[],"role":"practice","scope":"lesson","minutes":0,"choiceMode":"letters"},{"id":"columns","stage":"practice","type":"text","title":"Sort verbs and nouns","instructions":"","content":"","items":[{"columnWordId":"c1","prompt":"have","expected":"verbs"},{"columnWordId":"c2","prompt":"breakfast","expected":"nouns"}],"objectives":[],"role":"practice","scope":"lesson","minutes":0,"choiceMode":"columns","columns":[{"id":"verbs","title":"Verbs"},{"id":"nouns","title":"Nouns"}]},{"id":"free-columns","stage":"practice","type":"text","title":"Sort by your own routine","instructions":"","content":"","items":[{"columnWordId":"c3","prompt":"Have breakfast"},{"prompt":"Go to work","columnWordId":"c4"}],"objectives":[],"role":"practice","scope":"lesson","minutes":0,"choiceMode":"free_columns","columns":[{"id":"early","title":"Early"},{"id":"late","title":"Late"}]},{"id":"inline","stage":"practice","type":"text","title":"Choose the verb","instructions":"","content":"I ⟦choice:a1⟧ breakfast.","items":[{"inlineChoiceId":"a1","prompt":"have","options":["have","go"],"expected":"have","choiceAnswerIndex":0}],"objectives":[],"role":"practice","scope":"lesson","minutes":0,"choiceMode":"inline"},{"id":"gallery","stage":"practice","type":"text","title":"Describe the photo","instructions":"","content":"","items":[],"objectives":[],"role":"practice","scope":"lesson","minutes":0,"choiceMode":"gallery","mediaRequests":[{"id":"photo","kind":"image","target":"gallery","name":"Morning routine photo"}]},{"id":"label","stage":"practice","type":"text","title":"Label the bedroom","instructions":"","content":"","items":[],"objectives":[],"role":"practice","scope":"lesson","minutes":0,"choiceMode":"image_labeling","labelZones":[{"id":"zone-bed","answer":"bed","x":10,"y":60,"w":40,"h":20},{"id":"zone-clock","answer":"clock","x":70,"y":10,"w":15,"h":15}],"mediaRequests":[{"id":"label","kind":"image","target":"label","name":"Bedroom with a bed below left and a clock above right"}]},{"id":"image-gap","stage":"practice","type":"text","title":"Type the missing label","instructions":"","content":"","items":[],"objectives":[],"role":"practice","scope":"lesson","minutes":0,"choiceMode":"image_gap","imageGapMode":"type","labelZones":[{"id":"z1","answer":"breakfast","x":10,"y":15,"w":20,"h":10}],"mediaRequests":[{"id":"gap","kind":"image","target":"label","name":"Worksheet with “I have ___ at eight” in the upper left"}]},{"id":"media","stage":"practice","type":"video","title":"Listen for the time","instructions":"","content":"","items":[],"objectives":[],"role":"practice","scope":"lesson","minutes":0,"mediaRequests":[{"id":"audio","kind":"audio","target":"media","name":"Morning routine recording"}]},{"id":"vocabulary","stage":"practice","type":"text","title":"Review the vocabulary","instructions":"","content":"","items":[],"objectives":[],"role":"practice","scope":"lesson","minutes":0,"choiceMode":"vocabulary_list","vocabularyWords":[{"word":"breakfast","ipa":"ˈbrekfəst","translation":"завтрак"}]},{"id":"free-order","stage":"practice","type":"ranking","title":"Choose your own order","instructions":"","content":"","items":[{"prompt":"Get up"},{"prompt":"Have breakfast"},{"prompt":"Take a shower"}],"objectives":[],"role":"practice","scope":"lesson","minutes":0,"freeOrdering":true},{"id":"bingo","stage":"practice","type":"text","title":"Play morning Bingo","instructions":"","content":"","items":[],"objectives":[],"role":"practice","scope":"lesson","minutes":0,"choiceMode":"game","game":{"kind":"bingo","pairs":[["clock",""],["shower",""],["breakfast",""],["toast",""],["tea",""],["coffee",""],["juice",""],["milk",""],["bread",""]],"size":3,"mode":"words","goal":"line","listenOnly":true}}]}
```

<!-- generation-contract 7f3014b1a79b8f67b3dc380eeba5ac86631e83e07cdac044e53bffa2dd6d3584 -->
