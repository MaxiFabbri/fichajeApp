export function getDateTime() {
    const fecha = new Date();
    return {
      fechaStr: fecha.toLocaleDateString(),
      horaStr: fecha.toLocaleTimeString(),
    };
  }
  