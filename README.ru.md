# BERETS - Роботизированный комплекс сортировки яблок

[English](README.md) | [Интерактивная 3D-модель](https://ebergovin-ui.github.io/berets-robotic-apple-sorter/demo/)

![Собранный физический стенд BERETS с 4-осевым манипулятором, линейной рельсой, конвейером и лотками](media/berets-hardware-overview.jpg)

<a href="https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-3d-simulation.mp4"><img src="media/berets-3d-simulation.gif" alt="Анимированная 3D-симуляция полного цикла сортировки: яблоки подаются, распознаются и распределяются по красному, зелёному и жёлтому каналам, пока манипулятор меняет заполненный контейнер"></a>

▶ **3D-симуляция полного цикла (88 с, запускается сама)** — всё видео с первого кадра: яблоки сортируются по трём цветовым каналам, затем манипулятор заменяет заполненный контейнер. Нажмите на анимацию, чтобы открыть её в полном качестве. [Смотреть полное видео](https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-3d-simulation.mp4)

BERETS - это реальный физический стенд автоматической сортировки на базе Raspberry Pi 5, собранный нами с нуля. Поворотный дозатор подаёт яблоки на конвейерную ленту, верхняя камера в реальном времени распознаёт красные, зелёные и жёлтые яблоки (обученная модель YOLO + OpenCV), а три заслонки на сервоприводах направляют их в нужные контейнеры. Когда контейнер заполняется, 4-осевой манипулятор на линейной рельсе заменяет его на пустой.

В проекте я занимался 3D-моделированием и печатью деталей в Fusion 360, программной частью на Python, обучением и настройкой компьютерного зрения, веб-интерфейсом с 3D-двойником (Flask + Three.js) и переносом второй версии архитектуры на Ubuntu, ROS 2 Jazzy и Gazebo Harmonic.

## Видео

Каждое видео из таблицы ниже проигрывается прямо на этой странице как автозапускающаяся анимация целиком, с первой секунды — нажмите на анимацию, чтобы открыть видео в полном качестве.

| Видео | Что показано |
| --- | --- |
| [3D-симуляция полного цикла](https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-3d-simulation.mp4) | Полный цикл в 3D: подача и сортировка, выгрузка заполненного контейнера, установка пустого |
| [Живой запуск прототипа](https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-prototype-run.mp4) | Работающий физический стенд V2: дозатор, конвейер, аварийный стоп и заслонки |
| [Полное видео CAD-анимации](https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-full-cycle.mp4) | Сортировка и замена контейнера в CAD-модели с манипулятором на линейной рельсе |
| [Полная физическая запись прогона](https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-physical-sorting.mp4) | Конвейер и заслонки, сортирующие реальные яблоки |
| [Видео распознавания](https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-detection-example.mp4) | Работа модели YOLO на записи с физического стенда |

## Живой прототип и работа сортировки

![Крупный план конвейера, сортировочных заслонок и отсортированных яблок](media/berets-physical-prototype.jpg)

<a href="https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-prototype-run.mp4"><img src="media/berets-prototype-run.gif" alt="Физический стенд V2 в работе: дозатор, конвейер, заслонки и 4-осевой манипулятор на линейной рельсе"></a>

<a href="https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-physical-sorting.mp4"><img src="media/berets-physical-sorting.gif" alt="Реальная работа сортировочного конвейера"></a>

▶ **Живой запуск прототипа V2 (84 с, запускается сама)** — вся запись с первой секунды: цифровой двойник на ноутбуке, затем дозатор, конвейер, аварийный стоп и заслонки на стенде. Нажмите на анимацию, чтобы открыть её в полном качестве. [Смотреть полное видео](https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-prototype-run.mp4)

▶ **Физический прогон (67 с, запускается сама)** — конвейер и заслонки, сортирующие реальные яблоки, с первой секунды. Нажмите на анимацию, чтобы открыть её в полном качестве. [Смотреть полное видео](https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-physical-sorting.mp4)

## Компьютерное зрение (YOLO + OpenCV)

Верхняя камера Logitech C270 отслеживает яблоки на ленте и определяет момент срабатывания каждой заслонки прямо на Raspberry Pi 5.

![Кадр с верхней камеры с детекциями и рабочими зонами](media/berets-overhead-camera-detection.png)

<a href="https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-detection-example.mp4"><img src="media/berets-detection-example.gif" width="640" alt="Работа обученной модели YOLO на записи с физического стенда"></a>

[Видео распознавания](https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-detection-example.mp4) | [Лог предсказаний (JSON)](media/detection-example.json) *(веса модели и обучающий датасет не выложены в публичный репозиторий)*

## Веб-интерфейс, 3D-двойник и кинематика

Локальный веб-интерфейс (Flask + Three.js) показывает состояние линии, счётчик лотков, кнопку экстренного останова и текущее положение манипулятора в 3D.

![Веб-интерфейс BERETS на Flask и Three.js с 3D-двойником](media/berets-dashboard.png)

<a href="https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-full-cycle.mp4"><img src="media/berets-digital-twin.gif" alt="Полный цикл сортировки и замены контейнера в CAD-анимации"></a>

[Полное видео CAD-анимации](https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-full-cycle.mp4) | [Открыть интерактивную 3D-модель в браузере](https://ebergovin-ui.github.io/berets-robotic-apple-sorter/demo/)

3D-симуляция полного цикла — подача и сортировка, выгрузка заполненного контейнера, установка пустого: [berets-3d-simulation.mp4](https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-3d-simulation.mp4)

### Рабочая область и обратная кинематика манипулятора

![3D-визуализация рабочей области 4-осевого манипулятора](media/berets-workspace-3d.png)

![Аналитическое решение обратной задачи кинематики](media/berets-inverse-kinematics.png)

## Оборудование и стек

| Узел | Состав |
| --- | --- |
| Контроллер | Raspberry Pi 5, Python |
| Компьютерное зрение | Logitech C270, обученная YOLO, OpenCV |
| Сервоприводы | Hiwonder LX-224HV + HTD-45H в плече, шина UART |
| Линейная ось | Шаговый двигатель NEMA 17, драйвер TMC2209 |
| Механика | Поворотный дозатор, конвейер, 3 заслонки, 4-осевой манипулятор, стопки лотков |
| Веб-интерфейс и 3D | Flask, JavaScript, Three.js |
| Версия V2 | Ubuntu Linux, ROS 2 Jazzy, `ros2_control`, Gazebo Harmonic ([подробнее](docs/ROS2.md)) |
| Проектирование | Fusion 360, 3D-печать (Bambu Lab) |

Исходники: [Управление Classic и Flask UI](software/flask_app/) | [Утилиты компьютерного зрения](software/apple_sorting/) | [Документация по железу](docs/HARDWARE.md)

## Авторы

Берговин Егор Владимирович ([ebergovin-ui](https://github.com/ebergovin-ui)) и Перец Алексей Геннадьевич.
Руководители: Очеретний А. М. и Прохорович С. С., Национальный детский технопарк (Минск).

Права на исходный код и модели сохраняются за авторами. Сторонние компоненты перечислены в [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
