// vistas/data.js

// 1. Base de datos única de facturas
const FACTURAS_DB = [
    {
        id: "FAP-45210",
        fechaVencimiento: "2026-04-12",
        base: 1000.00,
        mora: 50.00,
        descuento: 0.00,
        estado: "vencida", // "pendiente", "vencida", "pagada"
        tipo: "Pago Factura",
        refEpayco: "EP-994812",
        fechaPago: "2026-05-12"
    },
    {
        id: "FAP-45399",
        fechaVencimiento: "2026-05-30",
        base: 500.00,
        mora: 0.00,
        descuento: 25.00,
        estado: "pendiente",
        tipo: "Pago Factura",
        refEpayco: null,
        fechaPago: null
    },
    {
        id: "FAP-45400",
        fechaVencimiento: "2026-06-15",
        base: 4320.00,
        mora: 0.00,
        descuento: 0.00,
        estado: "pendiente",
        tipo: "Pago Factura",
        refEpayco: null,
        fechaPago: null
    },
    {
        id: "FAP-45100",
        fechaVencimiento: "2026-03-01",
        base: 1150.00,
        mora: 50.00,
        descuento: 0.00,
        estado: "pagada",
        tipo: "Pago Factura",
        refEpayco: "EP-993755",
        fechaPago: "2026-03-05"
    }
];

// 2. Funciones globales de cálculo utilitarias
function obtenerEstadisticas() {
    let totalPendiente = 0;
    let carteraVencida = 0;
    
    let cantPorPagar = 0, sumaPorPagar = 0;    // Pendientes + Vencidas
    let cantPendientes = 0, sumaPendientes = 0;// Solo al día
    let cantVencidas = 0, sumaVencidas = 0;    // Solo vencidas
    let cantPagadas = 0, sumaPagadas = 0;      // Solo pagadas
    
    let ahorroProntoPago = 0;
    let totalMoraPagada = 0;

    FACTURAS_DB.forEach(f => {
        const totalFactura = f.base + f.mora - f.descuento;

        if (f.estado === "pendiente") {
            totalPendiente += totalFactura;
            cantPendientes++;
            sumaPendientes += totalFactura;
            
            cantPorPagar++;
            sumaPorPagar += totalFactura;
        } else if (f.estado === "vencida") {
            carteraVencida += totalFactura;
            cantVencidas++;
            sumaVencidas += totalFactura;
            
            cantPorPagar++;
            sumaPorPagar += totalFactura;
        } else if (f.estado === "pagada") {
            cantPagadas++;
            sumaPagadas += totalFactura;
            ahorroProntoPago += f.descuento;
            totalMoraPagada += f.mora;
        }
    });

    return {
        totalPendiente,
        carteraVencida,
        porPagar: { cant: cantPorPagar, suma: sumaPorPagar },
        pendientes: { cant: cantPendientes, suma: sumaPendientes },
        vencidas: { cant: cantVencidas, suma: sumaVencidas },
        pagadas: { cant: cantPagadas, suma: sumaPagadas },
        ahorroProntoPago,
        totalMoraPagada
    };
}

// Formateador de moneda colombiana / genérico
function formatearCOP(valor) {
    return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        minimumFractionDigits: 2
    }).format(valor);
}

// ====== DATOS EXCLUSIVOS PARA EL PORTAL INTERNO DE LA EMPRESA (PDPSAC) ======
const LOGS_SISTEMA_DB = [
    { fecha: "2026-07-17 14:22:10", tipo: "INFO", componente: "SAP Service Layer", mensaje: "Sincronización exitosa de lote de facturas.", usuario: "Sistema Automatizado" },
    { fecha: "2026-07-17 11:05:43", tipo: "ERROR", componente: "ePayco Webhook", mensaje: "Fallo de firma en intento de pago. Código HTTP 401 Unauthorized.", usuario: "Gateway ePayco" },
    { fecha: "2026-07-16 09:15:22", tipo: "WARNING", componente: "n8n Automation", mensaje: "Reintento de webhook de anticipo enviado con retraso (2min).", usuario: "n8n_Core" },
    { fecha: "2026-07-15 16:45:01", tipo: "CRITICAL", componente: "HANA-06 DB", mensaje: "Tiempo de espera agotado (Timeout) en consulta de cupo disponible.", usuario: "DB_Admin" }
];