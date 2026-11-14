# BERETS - robotic apple sorter

I worked on BERETS with A. G. Perets at the National Children's Technopark in Belarus. We built a demonstration system that sorts apples by colour and uses a robot arm on a linear rail to replace collection trays.

This repository contains the sanitised **BERETS Classic** software and project documentation. The physical prototype and the browser visualisation are shown separately below.

[Русское описание и подробная инструкция](README.ru.md)

## Physical prototype

![Real apples passing through the conveyor and sorting gates](media/berets-sorting-demo.gif)

Recorded operation of the actual sorting mechanism. This short preview shows the conveyor and colour gates; it is not a measurement of classification accuracy or throughput.

[Watch the full sorting recording - MP4, silent](media/berets-physical-sorting.mp4)

## How it works

1. A feeder releases apples onto the conveyor.
2. A camera and a YOLO model classify them as green, red or yellow. Object tracking helps avoid counting the same detection twice.
3. Gates direct apples into the corresponding trays.
4. When the configured tray count is reached, feeding pauses. The arm moves the full tray to its stack, brings an empty tray and clears the conveyor area before feeding resumes.

The demonstration configuration uses two apples per tray. Container sensors detect whether a tray is present; they do not independently count apples. Colour classification does not establish variety, ripeness or internal quality.

## Browser visualisation

![Recorded browser visualisation of the arm and tray handling](media/berets-digital-twin.gif)

The browser scene shows the machine layout and arm movement. It is a visualisation, not evidence of a Gazebo physics run or a measured physical trajectory. The footage above shows a recorded interface and may differ from this Classic release.

![Operator dashboard and digital twin](media/berets-dashboard.png)

## Engineering

- Raspberry Pi, Python, OpenCV and YOLO for vision and control.
- A conveyor, feeder, three sorting gates and tray-presence sensors.
- A four-axis arm mounted on a linear rail with 347 mm of usable travel.
- Saved waypoints for automatic tray handling; inverse kinematics for manual coordinate commands.
- A Flask operator interface with camera view, calibration, routes, diagnostics and access roles.
- Fusion 360 modelling and 3D-printed mechanical parts.

The project also includes separate work on Ubuntu, ROS 2 and Gazebo. Those sources are not included in this Classic release.

```mermaid
flowchart LR
    Camera --> Vision[OpenCV / YOLO]
    Vision --> Controller[Sorting controller]
    UI[Operator interface] <--> Controller
    Controller --> Hardware[Hardware gateway]
    Hardware --> Conveyor[Feeder and conveyor]
    Hardware --> Gates[Sorting gates]
    Hardware --> Arm[Arm and linear rail]
    Sensors[Tray sensors and endstops] --> Hardware
    Controller --> View[Browser visualisation]
```

## What has been demonstrated

The recordings show the physical sorter and a separate browser view. A full tray-replacement cycle was reported as tested during project development. I have not published a repeatable benchmark for accuracy, cycle time, positioning repeatability or long-term reliability yet. Software checks and a moving 3D scene do not replace those measurements.

## Explore the code

| Folder | Contents |
| --- | --- |
| `software/flask_app/` | Operator interface and machine control |
| `software/apple_sorting/` | Camera and vision utilities |
| `docs/` | Architecture, hardware and safe setup |
| `media/` | Physical recording, GIF previews and dashboard |

[Architecture](docs/ARCHITECTURE.md) · [Hardware](docs/HARDWARE.md) · [Safe setup](docs/SAFE_START.md) · [Development notes](docs/ROADMAP.md)

Real actuators are disabled in the public configuration. Start with the [setup instructions](README.ru.md#безопасный-локальный-запуск). Model weights, training images, accounts, secrets, network settings and calibrated routes are not included. Routes must be calibrated for each physical machine.

## Authors and use of materials

Project authors: **Yahor Biarhovin** (Берговин Егор Владимирович; [ebergovin-ui](https://github.com/ebergovin-ui)) and **A. G. Perets** (Перец Алексей Геннадьевич).

Supervisors: A. M. Ocheretniy and S. S. Prokhorovich, National Children's Technopark.

Rights to the original code, documentation and models remain with their authors. No open-source or commercial licence has been granted for BERETS. Redistribution, commercial use and derivative products require separate written permission. Third-party components keep their own licences; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
