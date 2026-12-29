const WORDS = [
  "STM32", "Altium Designer", "SystemVerilog", "FPGA", "LTspice", "KiCad", "C / C++", "Python",
  "UART", "SPI", "I2C", "PCB Layout", "Vivado", "ATmega328P",
];

export function Marquee() {
  const row = WORDS.map((word) => (
    <span key={word} className="flex items-center gap-10 whitespace-nowrap">
      <span className="text-mono text-sm uppercase tracking-[0.18em] text-text-muted">{word}</span>
      <span className="text-accent" aria-hidden="true">+</span>
    </span>
  ));
  return (
    <div className="overflow-hidden border-b border-border bg-bg/40 py-4 backdrop-blur-[2px]" aria-hidden="true">
      <div className="animate-marquee flex w-max gap-10">
        <div className="flex gap-10">{row}</div>
        <div className="flex gap-10">{row}</div>
      </div>
    </div>
  );
}
