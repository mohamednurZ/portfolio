// ---------------------------------------------------------------------------
// Project data. Add a new project by adding another object to this array —
// components/sections read from here, so nothing else needs to change.
//
// Fields marked "[ADD ...]" are placeholders where real information was not
// available and should be filled in with real, accurate content — never
// invented specs, results, or claims.
//
// TO ADD PHOTOS to a project:
//   1. Put the image file(s) in src/assets/projects/ (create the folder).
//   2. Import them at the top of this file, e.g.:
//        import maverickRender from "../assets/projects/maverick-render.png";
//   3. Add an `images` array to that project's object:
//        images: [
//          { src: maverickRender, alt: "Maverick PCB, top side, 3D render" },
//        ],
//      The first image doubles as the card's cover photo. Always write a
//      real, descriptive `alt` (screen readers and quick-skimming recruiters
//      both rely on it). An optional `caption` renders under the image in
//      the full case-study view.
// ---------------------------------------------------------------------------

import t16ElaboratedSchematic from "../assets/projects/t16-elaborated-schematic-v2.png";
import maverickSchematic1 from "../assets/projects/maverick-schematic-1.png";
import maverickSchematic2 from "../assets/projects/maverick-schematic-2.png";
import maverickSchematic3 from "../assets/projects/maverick-schematic-3.png";
import connect4FinalBoard from "../assets/projects/connect4-final-board.jpg";
import connect4Breadboard from "../assets/projects/connect4-breadboard.jpg";
import connect4Ws2812Timing from "../assets/projects/connect4-ws2812-timing.png";
import connect4LcdSpi from "../assets/projects/connect4-lcd-spi-capture.png";
import maverickPcb2d from "../assets/projects/maverick-pcb-2d.png";
import maverickPcb3d from "../assets/projects/maverick-pcb-3d.png";

export type ProjectStatus = "featured" | "secondary" | "coming-soon";

export interface Spec {
  label: string;
  value: string;
}

export interface CodeSnippet {
  lang: string;
  caption: string;
  code: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  status: ProjectStatus;
  oneLiner: string;
  role: string;

  problem: string;
  approach: string;
  implementation: string;
  engineering: string[];
  results: string[];
  learned: string[];
  limitations?: string[];

  hardware: string[];
  software: string[];
  concepts: string[];
  specs: Spec[];

  github?: string;
  demo?: string;
  images?: ProjectImage[];
  codeSnippet?: CodeSnippet;
}

export const projects: Project[] = [
  {
    slug: "t16-cpu",
    name: "T16: 16-bit CPU From Scratch",
    tagline: "Custom ISA · SystemVerilog · FPGA",
    status: "featured",
    oneLiner:
      "A single-cycle, 16-bit CPU with a custom instruction set and a two-pass Python assembler, built module-by-module in SystemVerilog and synthesized onto real FPGA hardware.",
    role: "Primary designer: ISA, RTL, and the Python assembler; collaborated with a project partner on board-level constraints and FPGA bring-up",

    problem:
      "Wanted to understand computer architecture from the inside rather than just programming against it: how a fetched instruction actually becomes a register write, an ALU operation, or a byte on a UART line, cycle by cycle.",

    approach:
      "Designed a small, fully custom, load/store instruction set (T16) before writing any RTL: 16 instructions across five encoding formats (R/I/L/B/J), 8 general-purpose registers with R0 hardwired to zero, no architectural flags register (branches compare two registers directly), and a Harvard memory model with separate instruction/data memory. Every decision in the ISA spec was made to keep a single-cycle datapath fully verifiable rather than to maximize feature breadth. Pipelining, interrupts, and a flags register were deliberately scoped out. A companion two-pass Python assembler translates T16 assembly mnemonics into 16-bit machine code, so test programs are written in assembly rather than hand-encoded hex.",

    implementation:
      "Implemented as 9 SystemVerilog hardware modules forming the full single-cycle datapath, built on short-lived feature branches (ALU and register file first, top-level integration last) and merged into main only after each module's own testbench passed. Final integration in cpu_top.sv wires together the program counter, instruction memory, instruction decoder, control unit, register file, ALU, memory decoder + data memory, and a UART transmitter, with fetch through write-back completing in a single clock period. Board-level constraints, timing, and pin-mapping for FPGA deployment were reviewed and debugged jointly with a project partner.",

    engineering: [
      "No flags register: conditional branches (BEQ/BNE) compare two registers directly, removing an entire class of control-path hazards a status register would introduce.",
      "Word-addressed memory instead of byte-addressed, eliminating alignment logic entirely, a deliberate simplification given the instruction and data widths involved.",
      "Memory-mapped UART: a store to address 0xFFF is intercepted by mem_decoder.sv before it reaches data memory and routed to a UART transmitter instead, giving the CPU a real, observable output channel with zero dedicated I/O opcodes.",
      "Register-file read-port reuse: SW's \"Rd\" field actually names a source register (the value being stored), not a destination. Since the register file only exposes two read ports, mem_write being asserted reroutes that field into the second read port instead of Rs2, documented explicitly in cpu_top.sv rather than left implicit.",
      "Every internal signal in cpu_top.sv is declared before any submodule instantiation references it, avoiding a real Vivado footgun: its single-pass compiler will silently create an implicit, possibly wrongly-sized wire the first time a signal is used ahead of its declaration.",
      "Two-pass assembler design: the first pass walks the source to resolve label addresses, so the second pass can emit machine code for forward branches and jumps that reference labels not yet seen at that point in the file.",
    ],

    results: [
      "Verified full CPU functionality by executing a 12-instruction Fibonacci-sequence program: all 8 computed values and final register states matched a hand-traced expected execution with zero errors.",
      "Synthesized and deployed the complete processor onto a Xilinx Zynq-7000 FPGA (Zybo Z7-10), with UART output observed on a PC terminal through an external FTDI USB-to-serial adapter wired to a Pmod pin.",
      "Per-module testbenches for the ALU, register file, and instruction decoder each print PASS/FAIL per check plus a final summary line; all pass ahead of top-level integration.",
    ],

    learned: [
      "How one ISA decision (dropping the flags register) propagates all the way down into hazard-free control logic: the right architectural constraint removes entire categories of bugs before any RTL is written.",
      "The payoff of testbenching modules in isolation before integration: bugs in the decoder or register file surfaced and were fixed long before they could hide inside full-CPU behavior.",
      "A concrete Vivado synthesis quirk (implicit wire creation from use-before-declare) that isn't obvious from the language spec alone and only shows up by actually synthesizing for hardware.",
      "What it takes to coordinate on shared hardware constraints (timing, pin-mapping) with a partner instead of working solo, where a decision on one side of the design has to stay compatible with the other.",
    ],

    limitations: [
      "Single-cycle only: no pipelining, interrupts, or exceptions.",
      "mem_decoder.sv doesn't feed a UART-busy signal back to the CPU, so a program issuing a second UART write before the first byte finishes transmitting may drop data.",
    ],

    hardware: [
      "Digilent Zybo Z7-10 (Xilinx Zynq-7000, xc7z010clg400-1)",
      "External USB-to-serial (FTDI) adapter on Pmod JE pin 0 for UART readout",
    ],
    software: [
      "SystemVerilog",
      "Python (custom two-pass assembler)",
      "Xilinx Vivado (synthesis + behavioral simulation)",
      "Git",
    ],
    concepts: [
      "Custom ISA / CPU architecture design",
      "Single-cycle datapath design",
      "Harvard memory architecture",
      "Memory-mapped I/O",
      "UART protocol implementation",
      "RTL verification / testbenches",
      "Assembler design (two-pass)",
      "FPGA synthesis & pin constraints",
    ],

    specs: [
      { label: "ISA", value: "Custom, 16-bit, load/store, 16 instructions / 5 formats" },
      { label: "Registers", value: "8 × 16-bit GPRs (R0 hardwired to 0)" },
      { label: "Memory", value: "4096 × 16-bit words, Harvard, word-addressed" },
      { label: "Modules", value: "9 SystemVerilog hardware modules" },
      { label: "Cycle model", value: "Single-cycle" },
      { label: "I/O", value: "Memory-mapped UART TX (address 0xFFF)" },
      { label: "Target", value: "Zybo Z7-10 (Zynq-7000)" },
      { label: "Clock frequency", value: "125 MHz" },
      { label: "FPGA utilization", value: "0.1% of available logic resources" },
    ],

    github: "https://github.com/mohamednurZ/Bare-metal-16-bit-CPU-design",

    images: [
      {
        src: t16ElaboratedSchematic,
        alt: "Elaborated RTL schematic of the T16 CPU from Xilinx Vivado, showing the synthesized datapath modules and their interconnect.",
        caption: "Elaborated design view from Vivado: the synthesized datapath modules wired together ahead of FPGA implementation.",
      },
    ],

    codeSnippet: {
      lang: "systemverilog",
      caption:
        "cpu_top.sv: reusing the register file's second read port for SW's source operand, with the reasoning documented inline rather than left implicit.",
      code: `// rs2_addr: branches read b_rs2. BUT for SW specifically, the ISA
// spec's "Rd" field is actually the *source* register holding the
// value to store (MEM[Rs1+imm6] = Rd), not a write destination.
// Since regfile only has two read ports, we reuse the second one:
// when mem_write is asserted (SW), route 'rd' into this read port
// instead of 'rs2', so its VALUE comes out as rs2_data and can be
// forwarded to mem_decoder as the data to store.
assign regfile_rs1_addr = use_branch_regs ? b_rs1 : rs1;
assign regfile_rs2_addr = use_branch_regs ? b_rs2 : (mem_write ? rd : rs2);`,
    },
  },

  {
    slug: "maverick-fc",
    name: "Drone Flight Controller (Maverick)",
    tagline: "Altium Designer · STM32F4 · IMU / Baro / Mag sensor stack",
    status: "featured",
    oneLiner:
      "A custom drone flight-controller PCB built around an STM32F405 with a full IMU/barometer/magnetometer sensor stack, plus a Python complementary-filter algorithm for real-time flight stabilization.",
    role: "Sole designer: schematic capture, component selection, and PCB layout in Altium Designer; also built the accompanying flight-stabilization algorithm in Python",

    problem:
      "Personal project motivated by an interest in FPV drones: wanted a flight-controller board built and understood from schematic to layout, rather than bought off the shelf, along with the sensor-fusion software that turns raw IMU data into a usable orientation estimate.",

    approach:
      "Built the sensor and I/O stack around an STM32F405RGT6 (64-pin LQFP, Arm Cortex-M4, 168 MHz): a Bosch BMI088 6-axis IMU (separate accelerometer and gyroscope dies) for attitude sensing, a BMP388 barometer for altitude, and a magnetometer for heading reference, the standard sensor combination for flight-controller attitude/position estimation. USB connectivity runs through a CH340N USB-to-serial bridge with USBLC6-2SC6 ESD protection on the data lines, an external Winbond W25N01G NAND flash chip is wired in for onboard data logging, EEPROM handles smaller persistent storage, SBUS input connects an RC receiver, and a PWM motor driver stage drives ESCs/servos.",

    implementation:
      "Schematic captured across three sheets in Altium Designer (MCU + power, sensor stack, and PWM/IO). The layout places 86 components across 47 unique BOM line items, including 14 custom PCB footprints (5 built to IPC standard) drawn from datasheets for parts with no match in the stock component library. PWM output headers expose multiple channels for motor/servo control, and dedicated BOOT0/BOOT1 pins plus a reset button are broken out for bootloader access during bring-up.",

    engineering: [
      "Chose the BMI088 over a combined 6-axis IMU part specifically for its separate accelerometer and gyroscope dies, a common flight-controller design choice to reduce gyro noise coupling from the accelerometer.",
      "Added dedicated ESD protection (USBLC6-2SC6) on the USB data lines rather than relying on the MCU's built-in tolerance, standard practice for a board with an exposed USB connector.",
      "Included external NAND flash (W25N01G) for onboard logging rather than depending solely on a USB/telemetry link to capture data.",
      "Built 14 custom footprints to IPC standard for parts missing from the stock library rather than approximating with the closest existing part, then ran a full Design Rule Check to catch clearance and routing errors before considering the layout fab-ready.",
      "[ADD: power-budget, decoupling, or grounding/layer-stack decisions worth calling out once layout is finalized.]",
    ],

    results: [
      "Design Rule Check across 13 constraint categories completed on the full 86-component layout with 0 short-circuit violations and 100% net routing completion (0 unrouted nets).",
      "Built and validated a real-time flight-stabilization algorithm in Python: a complementary filter (98%/2% weighting) fusing BMI088 accelerometer and gyroscope data to estimate pitch/roll orientation at a 50 Hz loop rate.",
    ],

    learned: [
      "How much of PCB layout correctness depends on verification done by hand: building 14 custom footprints from datasheets and running a full DRC surfaced issues a stock-library shortcut would have hidden until fabrication.",
    ],

    hardware: [
      "STM32F405RGT6 (Arm Cortex-M4, 64-pin LQFP, 168 MHz)",
      "Bosch BMI088 IMU (accelerometer + gyroscope)",
      "BMP388 barometric pressure sensor",
      "Magnetometer (heading reference)",
      "Winbond W25N01G NAND flash",
      "EEPROM (onboard configuration storage)",
      "SBUS input (RC receiver interface)",
      "PWM motor driver stage",
      "CH340N USB-to-serial bridge",
      "USBLC6-2SC6 ESD protection",
    ],
    software: ["Altium Designer (schematic capture + PCB layout)", "Python (flight-stabilization algorithm)"],
    concepts: [
      "PCB schematic design",
      "Component selection & datasheet review",
      "Custom PCB footprint creation (IPC standard)",
      "Design Rule Checking (DRC)",
      "Power & decoupling design",
      "USB interfacing & ESD protection",
      "Sensor fusion (complementary filter)",
      "Real-time control loops",
      "RC receiver interfacing (SBUS)",
      "PWM motor / servo control interfacing",
    ],

    specs: [
      { label: "MCU", value: "STM32F405RGT6 (Cortex-M4, LQFP-64, 168 MHz)" },
      { label: "IMU", value: "Bosch BMI088 (accel + gyro)" },
      { label: "Barometer", value: "BMP388" },
      { label: "Storage", value: "Winbond W25N01G NAND flash + EEPROM" },
      { label: "USB", value: "CH340N bridge + USBLC6-2SC6 ESD protection" },
      { label: "Components", value: "86 components, 47 unique BOM line items" },
      { label: "Custom footprints", value: "14 (5 built to IPC standard)" },
      { label: "DRC", value: "13 categories, 0 violations, 100% net routing" },
      { label: "Status", value: "Schematic + layout complete, not yet fabricated" },
    ],

    github: "https://github.com/mohamednurZ/Maverick",

    images: [
      {
        src: maverickPcb3d,
        alt: "3D render of the Maverick flight-controller PCB, showing the STM32 MCU, connectors, and mounted components.",
        caption: "3D render of the completed layout, generated in Altium Designer.",
      },
      {
        src: maverickPcb2d,
        alt: "2D top-down view of the Maverick flight-controller PCB layout with copper traces and silkscreen visible.",
        caption: "Top-side PCB layout: copper routing and silkscreen.",
      },
      {
        src: maverickSchematic1,
        alt: "Maverick flight-controller schematic sheet 1: LED indicators, power regulator, EEPROM, IMU, high-speed crystal, I2C pull-ups, decoupling capacitors, and the STM32F405RGT6 MCU.",
        caption: "Schematic sheet 1/3: power regulation, MCU, and the IMU/EEPROM/crystal support circuitry.",
      },
      {
        src: maverickSchematic2,
        alt: "Maverick flight-controller schematic sheet 2: magnetometer, SBUS inverter, NAND flash, barometer, connectors, and boot/reset switches.",
        caption: "Schematic sheet 2/3: magnetometer, barometer, flash storage, SBUS input, and connectors.",
      },
      {
        src: maverickSchematic3,
        alt: "Maverick flight-controller schematic sheet 3: PCA9685 PWM driver with output headers, power selection jumper, Micro-B USB connector with ESD protection, and CH340N USB-to-serial bridge.",
        caption: "Schematic sheet 3/3: PWM driver and motor/servo output headers, plus USB connector, ESD protection, and USB-to-serial bridge.",
      },
    ],
  },

  {
    slug: "connect4-atmega328p",
    name: "Connect Four on an ATmega328P",
    tagline: "ATmega328P · WS2812 LED board · Logic-analyzer verified",
    status: "featured",
    oneLiner:
      "A two-player Connect Four game on a bare ATmega328P: a 48-pixel WS2812 LED board, Nokia 5110 LCD, joystick, buzzer, and a 60-second turn clock, with timing and current measured on the bench.",
    role: "Four-person team project for ECE 312 (University of Alberta): hardware design, firmware, and bench verification",

    problem:
      "Build a complete, responsive two-player game on an 8-bit microcontroller where the turn timer, the LCD's SPI link, and the LED data signal all depend on one exact clock, while a 700 mA breadboard supply could not power 48 LEDs at full brightness (2.88 A worst case) and the 3.3 V LCD could not be driven directly by a 5 V microcontroller.",

    approach:
      "Chose a 14.7456 MHz crystal over the internal RC oscillator so the 1 ms tick, SPI clock, and WS2812 pulse widths are all derived from one stable source. That frequency exceeds the ATmega328P's 13.3 MHz limit at 3.3 V, so the system runs at 5 V with a 4-channel level shifter for the 3.3 V LCD. LED brightness is capped at 32/255 in firmware to stay inside the supply budget. Hardware was brought up one block at a time (LCD, joystick ADC, single LED stick, then everything together) so each fault traced to the last part added.",

    implementation:
      "Six daisy-chained 8-LED sticks form a 6-column by 7-row board (the top LED of each stick is the blinking cursor). Timer0 in CTC mode provides a 1 ms tick for the 60 s turn clock, cursor blink, and joystick repeat timing; Timer2 drives the buzzer so Timer0 stays dedicated to timekeeping. The firmware is a three-state machine (title, playing, result) with win detection across rows, columns, and both diagonals plus draw detection. LEDs are refreshed only when the board changes, because a full 48-pixel frame blocks interrupts for about 1.44 ms.",

    engineering: [
      "Crystal load capacitors: 18 pF load with an estimated 5 pF of stray capacitance gives an ideal 26 pF per capacitor; with 22 pF on hand, the load is 2 pF under spec, a shift of only a few parts per million.",
      "ADC joystick design: 10-bit ADC at a 128 prescaler (115.2 kHz, inside the 50 to 200 kHz accuracy window), and a 150-count dead zone that is 75 times larger than the ATmega328P's ±2 LSB absolute accuracy, so noise can never move the cursor.",
      "Hold-to-repeat cursor: one step immediately, a second after 400 ms, then every 200 ms, so a tap moves exactly one column and the full board is crossed in about one second.",
      "Non-blocking buzzer: each sound is a note table in program memory advanced by buzzer_update() once per loop, so melodies never stall the game.",
      "Overflow-safe timing: all timers store a start time and compare against a 32-bit millis() read inside an atomic block, so unsigned subtraction stays correct across the 49.7-day counter wrap.",
      "Imported-driver fixes: remapped the GLCD pins to the ATmega328P's hardware SPI, moved the WS2812 data pin to PD5, removed a stray sei() from the LED library so interrupts return in the caller's state, and swapped the joystick ADC channels to match the schematic.",
    ],

    results: [
      "WS2812 bit timing captured on a Digilent Analog Discovery 2: 0 bits high for 0.30 to 0.35 µs and 1 bits for 0.85 to 0.89 µs, with a 1.29 µs bit period, all inside the datasheet limits (0.25 to 0.55 µs, 0.65 to 0.95 µs, 1.25 ± 0.6 µs). Decoded colour bytes (G 0x10, R 0x20, B 0x00) matched the firmware's yellow.",
      "LCD SPI link decoded in WaveForms: the measured SPI clock was about 3.6 MHz against an expected 3.69 MHz (14.7456 MHz ÷ 4), under the PCD8544's 4 MHz limit. Power-up commands 21 12 D0 20 0C and the pixel bytes for \"CONNECT 4\" matched the firmware's font table.",
      "Measured LED current stayed at 0.05 A (title screen), 0.10 A (about 20 pieces), and 0.17 A (full board), against a 2.88 A theoretical full-white load. Total system draw was 0.15 to 0.3 A at 5 V, inside the module's 700 mA limit.",
      "Buzzer output measured 1,046.502 Hz against a 1,046.502 Hz (C6) target on the oscilloscope.",
      "Joystick rested at ADC X = 505, Y = 529 against the expected 512, inside the dead zone. All integrated tests passed (four in a row in every direction, full column, turn timeout, draw), meeting all six project requirements.",
    ],

    learned: [
      "Clock choice is a system-level decision: the crystal, the 5 V supply, the level shifter, and the LED timing all followed from one frequency requirement.",
      "Building and testing one block at a time found the pin mismatches in imported libraries and the 5 V to 3.3 V interface problem before any game logic existed.",
      "Instrument measurements can disagree with tool output: the WaveForms SPI decoder mislabelled a few bytes, and reading the data line by hand at the clock edges confirmed the LCD received the correct values.",
    ],

    limitations: [
      "Brightness is capped at 12.5% because of the small supply margin, so the LEDs can look dim in a bright room.",
      "A game cannot be abandoned except by finishing it or cycling power, and the breadboard build is fragile.",
    ],

    hardware: [
      "ATmega328P at 14.7456 MHz (external crystal)",
      "6 × Adafruit 8-LED WS2812 NeoPixel sticks (48 pixels)",
      "Nokia 5110 (PCD8544) LCD with a 4-channel 5 V to 3.3 V level shifter",
      "Analog joystick, push buttons, passive buzzer",
      "9 V battery with a 5 V / 3.3 V breadboard power module",
      "Microchip SNAP programmer; Digilent Analog Discovery 2",
    ],
    software: [
      "C (AVR-libc) on MPLAB X",
      "KiCad (schematic)",
      "WaveForms (logic analyzer and scope)",
      "GLCD and light_ws2812 libraries (modified)",
    ],
    concepts: [
      "Crystal clock design and load capacitance",
      "Timer CTC mode and interrupt-driven timekeeping",
      "SPI timing and logic-level translation",
      "WS2812 single-wire timing",
      "ADC configuration and dead-zone design",
      "Power budgeting and current measurement",
      "Finite state machines",
      "Incremental hardware bring-up and testing",
    ],

    specs: [
      { label: "MCU", value: "ATmega328P @ 14.7456 MHz, 5 V" },
      { label: "Board", value: "6 columns × 7 rows (42 cells), 48 WS2812 pixels" },
      { label: "Turn clock", value: "60 s per turn, 1 ms tick (OCR0A = 229, /64)" },
      { label: "LCD SPI clock", value: "≈3.6 MHz measured (limit 4 MHz)" },
      { label: "WS2812 bit timing", value: "0.30 to 0.35 µs (0), 0.85 to 0.89 µs (1)" },
      { label: "LED current", value: "0.05 A idle, 0.17 A full board (measured)" },
      { label: "LED brightness cap", value: "32 / 255" },
      { label: "Joystick dead zone", value: "±150 counts around 512" },
    ],

    images: [
      {
        src: connect4FinalBoard,
        alt: "Connect Four breadboard at the end of a drawn game: all 42 LED cells filled on six LED sticks, with the Nokia 5110 LCD showing GAME OVER and DRAW.",
        caption: "Final build at the end of a drawn game: all 42 cells lit, LCD showing the result and the 20 s countdown.",
      },
      {
        src: connect4Breadboard,
        alt: "Overhead view of the breadboard with six LED sticks, Nokia 5110 LCD, analog joystick, level shifter, buzzer, and ATmega328P.",
        caption: "Breadboard assembly: ATmega328P, level shifter, LCD, joystick, buzzer, and six chained LED sticks.",
      },
      {
        src: connect4Ws2812Timing,
        alt: "Logic analyzer capture of the WS2812 data line showing pulse widths of about 0.3 microseconds for zero bits and 0.87 microseconds for one bits, decoded as a yellow LED.",
        caption: "WS2812 data line on the Analog Discovery 2: decoded LED 1 = G 0x10, R 0x20, B 0x00 (yellow), with bit timing inside datasheet limits.",
      },
      {
        src: connect4LcdSpi,
        alt: "Logic analyzer capture of the LCD power-up sequence: reset released, then SPI command bytes 21 12 D0 20 0C.",
        caption: "LCD power-up on SPI: reset released at t = 0, then commands 21 12 D0 20 0C at about 3.6 MHz.",
      },
    ],

    codeSnippet: {
      lang: "c",
      caption:
        "timer.c: the 1 ms tick prescaler and compare value are computed from F_CPU at compile time, and millis() is read atomically so the 8-bit CPU never sees a half-updated 32-bit counter.",
      code: `/* Pick prescaler 64 if the 1 ms compare value fits in 8 bits, otherwise 256. */
#if ((F_CPU / 64UL / 1000UL) - 1) <= 255
  #define T0_PRESCALE_BITS ((1 << CS01) | (1 << CS00))   /* /64  */
  #define T0_OCR           ((F_CPU / 64UL / 1000UL) - 1)
#else
  #define T0_PRESCALE_BITS (1 << CS02)                   /* /256 */
  #define T0_OCR           ((F_CPU / 256UL / 1000UL) - 1)
#endif

uint32_t millis(void)
{
    uint32_t t;
    ATOMIC_BLOCK(ATOMIC_RESTORESTATE) { t = ms_count; }
    return t;
}`,
    },
  },

  {
    slug: "third-project",
    name: "[Project name coming soon]",
    tagline: "In progress",
    status: "coming-soon",
    oneLiner:
      "A third project is currently in progress and will be added here with a full write-up soon.",
    role: "",
    problem: "",
    approach: "",
    implementation: "",
    engineering: [],
    results: [],
    learned: [],
    hardware: [],
    software: [],
    concepts: [],
    specs: [],
  },
];

export const featuredProjects = projects.filter((p) => p.status === "featured");
export const otherProjects = projects.filter((p) => p.status !== "featured");
