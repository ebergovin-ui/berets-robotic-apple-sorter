# ROS 2 version

BERETS V2 is a separate implementation on **Ubuntu 24.04, ROS 2 Jazzy and Gazebo Harmonic**. It retains the operator interface and CAD geometry, with motion and sorting separated into ROS packages.

| Package | Role |
| --- | --- |
| `berets_description` | CAD meshes, URDF/Xacro, joint axes and assembly transforms |
| `berets_control` | ros2_control configuration and trajectory controller |
| `berets_motion` | Motion gateway, HOME/STOP, route execution and exclusive axis ownership |
| `berets_sorting` | Sorting state machine, tray replacement and inventory events |
| `berets_interfaces` | Actions, services and state messages |
| `berets_web` | Operator commands and live scene display |
| `berets_gazebo` | Gazebo world and simulation integration |

In simulation, route execution sends `FollowJointTrajectory` goals to the controller. Joint states and TF provide the robot pose; Gazebo scene telemetry supplies object poses to the browser. The browser displays the scene rather than acting as the motion controller.

The Classic prototype uses Raspberry Pi control, UART servos, GPIO and camera inference. The ROS 2 work is a separate development branch, with simulation and hardware adapters kept distinct. A completed browser animation does not establish a completed physical V2 cycle.

This public repository contains the Classic source and a read-only CAD viewer. It does **not** contain the V2 ROS workspace, private machine calibration, saved routes or YOLO weights. The README video was captured from the V2 CAD viewer using an offline recording adapter; ROS and Gazebo were not running during that capture.
