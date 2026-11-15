# BERETS

BERETS сортирует красные, зелёные и жёлтые яблоки с помощью YOLO и OpenCV на Raspberry Pi 5. Поворотный дозатор подаёт яблоки на конвейер, сервоприводные заслонки направляют их в контейнеры. Четырёхосевой манипулятор на линейной оси заменяет заполненные контейнеры пустыми.

[English](README.md) · [Интерактивная 3D-модель](https://ebergovin-ui.github.io/berets-robotic-apple-sorter/demo/)

## Компоненты

| Компонент | Оборудование / ПО |
| --- | --- |
| Вычислитель | Raspberry Pi 5, Python |
| Компьютерное зрение | Logitech C270, YOLO, OpenCV |
| Сервоприводы | Hiwonder LX-224HV; на плече — Hiwonder HTD-45H; шина UART |
| Линейная ось | Шаговый двигатель NEMA 17, драйвер TMC2209 |
| Механизмы | Поворотный дозатор, конвейер, три заслонки, манипулятор и стопки контейнеров |
| Веб-интерфейс | Flask, JavaScript, Three.js |
| Разработка V2 | Ubuntu, ROS 2 Jazzy, ros2_control, Gazebo Harmonic |
| Конструкция | Fusion 360, 3D-печать |

Опубликованы [исходники управления Classic](software/flask_app/) и [утилиты компьютерного зрения](software/apple_sorting/). [Реализация на ROS 2](docs/ROS2.md) находится в отдельном рабочем пространстве и сюда не включена.

## Сортировка и замена контейнера

<a href="https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-full-cycle.mp4"><img src="media/berets-digital-twin.gif" width="1000" alt="Полный цикл сортировки и замены контейнера — CAD-анимация"></a>

[Полное видео](https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-full-cycle.mp4) · CAD-анимация; физическая работа комплекса показана отдельно ниже.

## Компьютерное зрение

![Распознавание и рабочие зоны на кадре верхней камеры комплекса](media/berets-overhead-camera-detection.png)

![Предсказания YOLO на записи физического прототипа](media/berets-detection-example.gif)

[Видео распознавания](media/berets-detection-example.mp4) · [Предсказания модели](media/detection-example.json). Веса и обучающий набор не опубликованы.

## Физический прототип

![Реальная сортировка яблок](media/berets-sorting-demo.gif)

[Видео физической сортировки](media/berets-physical-sorting.mp4)

## Авторы

Берговин Егор Владимирович ([ebergovin-ui](https://github.com/ebergovin-ui)) и Перец Алексей Геннадьевич. Руководители: Очеретний А. М. и Прохорович С. С., Национальный детский технопарк.

Права на исходный код и модели сохраняются за авторами. [Лицензии сторонних компонентов](THIRD_PARTY_NOTICES.md).
