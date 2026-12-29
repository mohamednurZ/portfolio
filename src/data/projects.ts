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
import gcBreadboard from "../assets/projects/gamectl-breadboard.jpg";
import gcState from "../assets/projects/gamectl-state-diagram.png";
import gcSchematic from "../assets/projects/gamectl-schematic.png";
import gcUart from "../assets/projects/gamectl-uart-byte.png";
import ampBreadboard from "../assets/projects/amp2-breadboard.png";
import ampLtspice from "../assets/projects/amp2-ltspice-full.png";
import ampGainScope from "../assets/projects/amp2-gain-scope.png";
import ampTransferScope from "../assets/projects/amp2-transfer-scope.png";
import ampSwingScope from "../assets/projects/amp2-swing-scope.png";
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
      "A single-cycle 16-bit CPU with a custom instruction set and a Python assembler, written in SystemVerilog and running on a Zybo Z7-10 FPGA.",
    role: "Primary designer: ISA, RTL, and the Python assembler; collaborated with a project partner on board-level constraints and FPGA bring-up",

    problem:
      "Built to understand computer architecture from the inside. The instruction set was kept small so the single-cycle datapath could be verified module by module, then synthesized onto an FPGA with UART output read on a PC terminal. Pipelining, interrupts, and a flags register were left out on purpose.",

    approach: "",
    implementation: "",
    engineering: [],

    results: [
      "16 instructions in 5 formats (R/I/L/B/J); 8 registers with R0 hardwired to 0; no flags register, branches compare two registers directly.",
      "9 SystemVerilog modules; Harvard memory of 4096 × 16-bit words, word-addressed.",
      "UART transmitter memory-mapped at address 0xFFF, so output needs no dedicated I/O opcodes.",
      "12-instruction Fibonacci program: all 8 computed values and final register states matched the hand trace, 0 errors.",
      "Runs at 125 MHz on a Zynq-7000 (xc7z010) using 0.1% of the logic.",
      "Per-module testbenches for the ALU, register file, and decoder all pass before top-level integration.",
      "Known limit: no UART busy feedback, so back-to-back UART writes can drop data.",
    ],

    learned: [],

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
      "A drone flight-controller PCB around an STM32F405 with IMU, barometer, and magnetometer, plus a Python complementary filter for pitch and roll.",
    role: "Sole designer: schematic capture, component selection, and PCB layout in Altium Designer; also built the accompanying flight-stabilization algorithm in Python",

    problem:
      "Personal project to take a flight controller from schematic to layout instead of buying one. Schematic and PCB layout are complete in Altium Designer; the board has not been fabricated. The orientation filter runs in Python on BMI088 data.",

    approach: "",
    implementation: "",
    engineering: [],

    results: [
      "STM32F405RGT6 (Cortex-M4, 168 MHz) with Bosch BMI088 IMU, BMP388 barometer, and a magnetometer.",
      "3 schematic sheets; 86 components across 47 unique BOM line items.",
      "14 custom footprints drawn from datasheets, 5 of them to IPC standard.",
      "Design Rule Check across 13 constraint categories: 0 short-circuit violations, 100% net routing, 0 unrouted nets.",
      "Complementary filter weighted 98% gyro / 2% accelerometer at a 50 Hz loop rate.",
      "Winbond W25N01G NAND flash for logging, CH340N USB bridge with USBLC6-2SC6 ESD protection, SBUS receiver input, PWM motor outputs.",
    ],

    learned: [],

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
      "A two-player Connect Four game on a bare ATmega328P with a 48-pixel WS2812 LED board, Nokia 5110 LCD, joystick, buzzer, and 60-second turn clock.",
    role: "Four-person team project: hardware design, firmware, and bench verification",

    problem:
      "Four-person team project. The turn timer, LCD SPI link, and LED data signal all derive from one 14.7456 MHz crystal, so the system runs at 5 V with a level shifter for the 3.3 V LCD. Hardware was brought up one block at a time and verified with a logic analyzer and oscilloscope.",

    approach: "",
    implementation: "",
    engineering: [],

    results: [
      "WS2812 timing measured: 0 bit high 0.30 to 0.35 µs, 1 bit high 0.85 to 0.89 µs, 1.29 µs period, all inside datasheet limits.",
      "LCD SPI clock about 3.6 MHz measured (3.69 MHz expected), under the PCD8544's 4 MHz limit.",
      "LED current measured at 0.05 A (title), 0.10 A (about 20 pieces), 0.17 A (full board) against a 2.88 A full-white worst case; brightness capped at 32/255.",
      "Total draw 0.15 to 0.3 A at 5 V, inside the 700 mA supply limit.",
      "Buzzer measured 1,046.502 Hz against a 1,046.502 Hz (C6) target.",
      "Joystick rests at ADC X = 505, Y = 529 (center 512), inside a ±150 count dead zone.",
      "14.7456 MHz exceeds the ATmega328P's 13.3 MHz limit at 3.3 V, hence the 5 V supply.",
      "All six project requirements met: four in a row in every direction, full column, turn timeout, and draw all tested.",
    ],

    learned: [],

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
    slug: "game-controller-atmega328p",
    name: "Serial Game Controller on an ATmega328P",
    tagline: "ATmega328P · UART · 10-bit ADC · HD44780 LCD",
    status: "featured",
    oneLiner:
      "A joystick, fire button, and 2×16 LCD game controller on a bare ATmega328P that plays a game server over UART at 115,200 baud.",
    role: "Individual project: circuit design, firmware, and bench testing",

    problem:
      "Built a hand controller that waits for a key press, fetches the game name and player handle from a PC server, then loops: it sends joystick and fire-button state, asks for score and ammo, shows them on the LCD, and answers the server's S and A requests. The chip runs from a 14.7456 MHz crystal so the UART divides to exactly 115,200 baud. UART timing, joystick voltages, and LCD signals were all checked on a scope.",

    approach: "",
    implementation: "",
    engineering: [],

    results: [
      "UART: UBRR = 7 at 14.7456 MHz gives exactly 115,200 baud, 0% error. Scope read a bit width of about 8.7 µs against 8.68 µs calculated and a frame of about 87 µs against 86.8 µs.",
      "Clock: low fuse byte changed from 0x62 to 0xEF (external crystal, divide-by-8 off); high and extended fuses left at 0xD9 and 0xFF.",
      "ADC: 115.2 kHz ADC clock (prescaler 128, inside the 50 to 200 kHz range); AVCC measured at 5.124 V, so one count is about 5.0 mV; ±3% dead zone is about 75 mV either side of center.",
      "Joystick: rests at about 2.6 V and sends 0; full left reads 0 V and sends -100; full right reads 5.146 V and sends +100 (one push read +099).",
      "Fire button: 5.016 V released, 0 V pressed; a 227.6 ms press captured. The internal pull-up means 0 counts as pressed.",
      "Protocol: reply must be exactly 8 characters (S, 3 digits, A, 3 digits). Bad replies send X and leave stored score and ammo unchanged; input lines are cut at 19 characters.",
      "LCD in 4-bit mode: RS-to-E setup about 2.1 to 2.3 µs against a 40 ns minimum, so timing has wide margin. Backlight 2.10 mA through a 1 kΩ resistor.",
      "Bug fixed: LCD driver delays derive from F_CPU, so it had to be set to 14,745,600 to match the crystal.",
      "Open issue: after a reset the bottom LCD row keeps old text until a full power cycle; the fix (clear row 2 at start-up) is identified but not applied.",
      "Open issue: lab supply showed 0.20 A against about 12 mA expected from the known loads; cause not found. Crystal load (15 pF calculated against 18 pF specified) was calculated, not measured.",
    ],

    learned: [],

    hardware: [
      "ATmega328P at 14.7456 MHz (CTS ATS147B crystal, 22 pF load capacitors)",
      "Two-axis analog joystick module and fire button",
      "2×16 HD44780 character LCD with contrast potentiometer",
      "FT232 USB-to-serial adapter",
      "Microchip SNAP adapter (ISP programming)",
      "Digilent Discovery 2 scope and logic analyzer",
    ],
    software: ["C (AVR-libc)", "KiCad (schematic)", "WaveForms", "PuTTY (server terminal)"],
    concepts: [
      "UART baud-rate calculation",
      "AVR fuse and clock configuration",
      "ADC conversion and dead-zone design",
      "HD44780 4-bit interfacing and timing",
      "State-machine firmware",
      "Serial protocol parsing and validation",
      "Scope-based verification",
    ],

    specs: [
      { label: "MCU", value: "ATmega328P @ 14.7456 MHz, 5 V" },
      { label: "Serial link", value: "115,200 baud, 8N1, 0% error" },
      { label: "ADC", value: "10-bit, AVCC reference, 115.2 kHz clock" },
      { label: "Joystick dead zone", value: "±3% (about 15 counts)" },
      { label: "Display", value: "2×16 LCD, 4-bit mode" },
      { label: "Control message", value: "C±xxx±yyyB (X, Y in percent, button)" },
      { label: "Fuses", value: "Low 0xEF, high 0xD9, extended 0xFF" },
    ],

    images: [
      {
        src: gcBreadboard,
        alt: "Game controller on a breadboard: ATmega328P, crystal, joystick, FT232 adapter, and an LCD showing a game name, handle, ammo, and score.",
        caption: "The finished controller: LCD shows game name on top, handle, ammo, and score below.",
      },
      {
        src: gcState,
        alt: "State diagram: init, wait for key, get game, get handle, then a loop of send control, query status, show status, read command, and reply.",
        caption: "Firmware state diagram: three startup states, then one repeating loop.",
      },
      {
        src: gcSchematic,
        alt: "KiCad schematic of the ATmega328P with crystal, LCD, joystick, fire button, reset pull-up, and programming header.",
        caption: "KiCad schematic of the final circuit.",
      },
      {
        src: gcUart,
        alt: "Scope capture of one UART byte, 0x53 (S), with start and stop bits, one bit about 8.7 microseconds.",
        caption: "One UART byte (0x53, S) at 20 µs/div: one bit is about 8.7 µs.",
      },
    ],

    codeSnippet: {
      lang: "c",
      caption: "Joystick conversion: ADC count to -100..+100 percent, separate divisors per side, ±3% dead zone.",
      code: `int16_t adc_to_percent(uint16_t adc)
{
    int16_t v = (int16_t)adc - ADC_CENTRE;   // -512..+511
    int16_t pct;
    if (v >= 0) pct = (int32_t)v * 100 / 511;
    else        pct = (int32_t)v * 100 / 512;
    if (pct > 100)  pct = 100;
    if (pct < -100) pct = -100;
    if (pct >= -DEAD_ZONE && pct <= DEAD_ZONE) pct = 0;
    return pct;
}`,
    },
  },

  {
    slug: "bjt-audio-amplifier",
    name: "Two-Stage BJT Audio Amplifier",
    tagline: "2N4401 · LTspice · Theory vs. simulation vs. bench",
    status: "featured",
    oneLiner:
      "A two-stage BJT audio amplifier (emitter follower into common emitter): hand-designed, simulated in LTspice, built on a breadboard, and measured.",
    role: "Two-person lab project: hand design, LTspice simulation, breadboard build, bench measurement, and error analysis",

    problem:
      "Lab project for two people, targeting 7 ± 0.5 V/V gain at 1 kHz, input resistance above 10 kΩ, and more than 10 Vpp output from a 20 V supply into a 1.2 kΩ load. Two of three specs were met. The gain missed, and the cause was analyzed but not isolated.",

    approach: "",
    implementation: "",
    engineering: [],

    results: [
      "Input resistance 15.3 kΩ measured (16.99 kΩ calculated, 16.69 kΩ simulated). Spec met.",
      "Maximum undistorted output 12.1 Vpp; clipping began at 12.7 Vpp. Spec met.",
      "Loaded gain 5.89 V/V measured against 6.96 calculated and 6.90 simulated, 15% below simulation. Spec not met.",
      "Bench DC bias within 0.6% of simulation (common-emitter VC 8.022 V measured, 8.026 V simulated).",
      "Gain shortfall points to about 20 Ω of extra emitter-path resistance; ±5% resistor tolerance only spans 6.31 to 7.68 V/V.",
      "Output resistance 1.16 kΩ measured (1.194 kΩ simulated).",
      "−3 dB points at 69.9 Hz and 8.71 MHz measured, against 11.51 Hz and 33.47 MHz simulated.",
      "Proposed fix, not built: lower RE from 82 Ω to about 62 Ω.",
    ],

    learned: [],

    hardware: [
      "2 × 2N4401 NPN BJTs",
      "GW Instek GPS-3303 bench supply (20 V)",
      "Keysight EDUX1052G oscilloscope with built-in function generator (50 Ω)",
      "Wavetek BDM40 DMM and a resistor substitution box",
      "1200:8 Ω transformer and 8 Ω speaker",
    ],
    software: ["LTspice (DC, transient, and AC measurements)"],
    concepts: [
      "BJT biasing and Q-point design",
      "Emitter follower and common-emitter stages",
      "Input and output resistance, loading",
      "Impedance matching with a transformer",
      "Maximum undistorted swing",
      "Frequency response and −3 dB cutoffs",
      "Theory vs. simulation vs. measurement error analysis",
    ],

    specs: [
      { label: "Supply", value: "20 V" },
      { label: "Gain @ 1 kHz", value: "5.89 V/V measured (target 7 ± 0.5, not met)" },
      { label: "Input resistance", value: "15.3 kΩ measured (target > 10 kΩ, met)" },
      { label: "Output swing", value: "12.1 Vpp without visible clipping (target > 10 Vpp, met)" },
      { label: "Output resistance", value: "1.16 kΩ measured" },
      { label: "Load", value: "1.2 kΩ (8 Ω speaker via 1200:8 Ω transformer)" },
      { label: "Simulated gain", value: "6.90 V/V (LTspice)" },
    ],

    images: [
      {
        src: ampBreadboard,
        alt: "Annotated breadboard layout of the two-stage amplifier: emitter follower, common-emitter stage, interstage coupling, impedance-matching transformer, and 8 ohm speaker.",
        caption: "Amplifier on a single breadboard in the speaker-load configuration.",
      },
      {
        src: ampLtspice,
        alt: "LTspice schematic of the complete two-stage amplifier with a 1.2 kilohm dummy load.",
        caption: "LTspice schematic of the complete amplifier with the 1.2 kΩ dummy load.",
      },
      {
        src: ampGainScope,
        alt: "Oscilloscope capture of the combined amplifier at 1 kilohertz: 560 millivolts peak-to-peak in, 3.30 volts peak-to-peak out.",
        caption: "Combined gain at 1 kHz: 560 mVpp in, 3.30 Vpp out, a loaded gain of 5.89 V/V.",
      },
      {
        src: ampTransferScope,
        alt: "Oscilloscope XY-mode dynamic transfer characteristic of the combined amplifier with cursors reading a slope of 6.32.",
        caption: "Dynamic transfer characteristic (XY mode): cursor slope of 6.32 V/V.",
      },
      {
        src: ampSwingScope,
        alt: "Oscilloscope capture of the largest undistorted output of the combined amplifier, 12.1 volts peak-to-peak.",
        caption: "Largest undistorted output: 12.1 Vpp for a 2.01 Vpp input, no visible flattening.",
      },
    ],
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
