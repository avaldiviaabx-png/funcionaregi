# 💰 Aplicación de Gestión Financiera Personal

Una aplicación web completa y moderna para gestionar tus finanzas personales de manera inteligente. Desarrollada con React, TypeScript, Tailwind CSS y Supabase.

## ✨ Características Principales

### 📊 Nivel Básico
- ✅ **Sistema de Transacciones**: Registro completo de ingresos y gastos con validación
- ✅ **Categorías Personalizables**: Organiza tus transacciones por categorías (Alimentación, Transporte, etc.)
- ✅ **Métodos de Pago**: Gestiona diferentes cuentas y métodos de pago
- ✅ **Filtros Avanzados**: Filtra por mes, año, categoría y método de pago
- ✅ **Dashboard Interactivo**: Panel de control con métricas clave en tiempo real
- ✅ **Gráficos Visuales**:
  - Tendencia mensual de ingresos, gastos y ahorros
  - Distribución por categorías (gráfico circular)
  - Comparación mensual (gráfico de barras)

### 💼 Nivel Intermedio
- ✅ **Sistema de Presupuestos**: Configura límites mensuales por categoría
- ✅ **Indicadores de Progreso**: Visualiza el porcentaje usado de cada presupuesto
- ✅ **Sistema de Alertas**: Notificaciones cuando te acercas o superas un presupuesto
- ✅ **Metas de Ahorro**:
  - Crea metas personalizadas con nombre, objetivo y fecha límite
  - Seguimiento visual del progreso
  - Agregar fondos incrementalmente
- ✅ **Panel de Estadísticas**: Top 5 gastos más altos, tasa de ahorro y más

### 🤖 Nivel Avanzado
- ✅ **Análisis Inteligente**:
  - Detección automática de patrones de gasto
  - Comparación entre períodos
  - Identificación de tendencias 
- ✅ **Sugerencias Personalizadas**:
  - Recomendaciones de ahorro basadas en tus hábitos
  - Alertas de gastos inusuales
  - Consejos para optimizar tu presupuesto
- ✅ **Reportes Automáticos**: Resúmenes mensuales con métricas clave

## 🛠 Tecnologías Utilizadas

- **Frontend**: React 18 + TypeScript
- **Estilos**: Tailwind CSS
- **Gráficos**: Recharts
- **Base de Datos**: Supabase (PostgreSQL)
- **Autenticación**: Supabase Auth
- **Iconos**: Lucide React
- **Build Tool**: Vite

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── Analysis/          # Componentes de análisis inteligente
│   │   └── InsightsPanel.tsx
│   ├── Auth/              # Autenticación
│   │   └── Auth.tsx
│   ├── Budgets/           # Gestión de presupuestos
│   │   ├── BudgetCard.tsx
│   │   └── BudgetForm.tsx
│   ├── Charts/            # Gráficos
│   │   ├── CategoryPieChart.tsx
│   │   ├── ComparisonBarChart.tsx
│   │   └── MonthlyTrendChart.tsx
│   ├── Dashboard/         # Dashboard principal
│   │   ├── Dashboard.tsx
│   │   └── StatCard.tsx
│   ├── Filters/           # Filtros
│   │   └── FilterBar.tsx
│   ├── Goals/             # Metas de ahorro
│   │   ├── GoalCard.tsx
│   │   └── GoalForm.tsx
│   ├── Navigation/        # Navegación
│   │   ├── Navbar.tsx
│   │   └── TabNav.tsx
│   └── Transactions/      # Transacciones
│       ├── TransactionForm.tsx
│       └── TransactionList.tsx
├── hooks/                 # Custom Hooks
│   ├── useAuth.ts
│   ├── useBudgets.ts
│   ├── useCategories.ts
│   ├── usePaymentMethods.ts
│   ├── useSavingsGoals.ts
│   └── useTransactions.ts
├── lib/                   # Configuración
│   └── supabase.ts
├── types/                 # Tipos TypeScript
│   └── database.ts
└── utils/                 # Utilidades
    ├── analysisUtils.ts   # Funciones de análisis
    └── dateUtils.ts       # Utilidades de fecha y formato
```

## 🚀 Instalación y Uso

### Prerrequisitos
- Node.js 18 o superior
- Cuenta de Supabase (ya configurada)

### Instalación

1. Instala las dependencias:
```bash
npm install
```

2. Las variables de entorno ya están configuradas en `.env`

3. Inicia el servidor de desarrollo:
```bash
npm run dev
```

4. Abre tu navegador en `http://localhost:5173`

### Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Genera la versión de producción
- `npm run preview` - Previsualiza la versión de producción
- `npm run lint` - Ejecuta el linter
- `npm run typecheck` - Verifica los tipos TypeScript

## 🎨 Diseño y UX

La aplicación cuenta con:
- ✨ **Diseño Moderno**: Interface oscura con gradientes y efectos glassmorphism
- 📱 **Totalmente Responsive**: Funciona perfectamente en móvil, tablet y desktop
- 🎭 **Animaciones Suaves**: Transiciones fluidas y micro-interacciones
- 🎨 **Código de Colores Intuitivo**: Verde para ingresos, rojo para gastos, azul para ahorros
- ♿ **Accesible**: Contraste adecuado y navegación intuitiva

## 💾 Base de Datos

La aplicación utiliza Supabase con las siguientes tablas:

- **categories**: Categorías de transacciones
- **payment_methods**: Métodos de pago y cuentas
- **transactions**: Registro de todas las transacciones
- **budgets**: Presupuestos mensuales por categoría
- **savings_goals**: Metas de ahorro
- **alerts**: Sistema de notificaciones

Todas las tablas cuentan con Row Level Security (RLS) habilitado para máxima seguridad.

## 🔐 Seguridad

- ✅ Autenticación segura con Supabase Auth
- ✅ Row Level Security (RLS) en todas las tablas
- ✅ Validación de datos tanto en frontend como backend
- ✅ Políticas restrictivas: los usuarios solo acceden a sus propios datos

## 🎯 Funcionalidades por Sección

### Dashboard
- Tarjetas con métricas principales (Ingresos, Gastos, Ahorro, Balance)
- Gráfico de tendencia mensual (últimos 6 meses)
- Distribución de gastos por categoría
- Transacciones recientes
- Presupuestos activos

### Transacciones
- Formulario completo con validación
- Lista de transacciones con filtros
- Búsqueda por categoría y método de pago
- Eliminación de transacciones

### Presupuestos
- Creación de presupuestos por categoría
- Visualización del porcentaje usado
- Alertas visuales cuando se excede el límite
- Cálculo automático del gasto actual

### Metas de Ahorro
- Creación de metas personalizadas
- Seguimiento del progreso
- Agregar fondos de forma incremental
- Notificación al completar una meta

### Análisis
- Tasa de ahorro actual
- Patrones de gasto detectados
- Sugerencias personalizadas
- Top 5 gastos más altos
- Comparación entre períodos

## 📈 Próximas Mejoras

- Exportación de reportes en PDF
- Gráficos adicionales (área, radar)
- Modo claro/oscuro
- Recordatorios de pagos recurrentes
- Sincronización con cuentas bancarias
- App móvil nativa

## 🤝 Contribución

Este proyecto fue desarrollado siguiendo las mejores prácticas de React y TypeScript. El código está organizado de forma modular y es fácil de mantener y extender.

## 📄 Licencia

MIT License - Siéntete libre de usar este proyecto para tus propios fines.

---

**Desarrollado con ❤️ usando React, TypeScript y Supabase**
