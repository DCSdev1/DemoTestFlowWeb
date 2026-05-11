"use client";

import { useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Bell,
  CheckCircle2,
  ClipboardList,
  FileText,
  Home as HomeIcon,
  Layers3,
  Loader2,
  LogOut,
  PackageCheck,
  Search,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  UserCog,
  X,
  XCircle
} from "lucide-react";
import { Badge, Button, Input, Panel, Select, Skeleton } from "@/components/ui";

type Role = "Ops Manager" | "QA Lead" | "Auditor";
type View = "Inicio" | "Ordenes" | "Nueva orden" | "Validaciones" | "Ajustes";
type FormData = {
  companyName: string;
  taxId: string;
  email: string;
  policyNumber: string;
  productLine: string;
  priority: string;
  country: string;
  amount: string;
  description: string;
  hasDocuments: boolean;
  acceptReview: boolean;
};
type Errors = Partial<Record<keyof FormData, string>>;

const users = [
  { email: "ops.manager@testflow.example", password: "TestFlow2026!", name: "Laura Medina", role: "Ops Manager" as Role },
  { email: "qa.lead@testflow.example", password: "TestFlow2026!", name: "Diego Ramos", role: "QA Lead" as Role },
  { email: "auditor@testflow.example", password: "TestFlow2026!", name: "Sofia Martin", role: "Auditor" as Role }
];

const emptyOrder: FormData = {
  companyName: "",
  taxId: "",
  email: "",
  policyNumber: "",
  productLine: "",
  priority: "",
  country: "",
  amount: "",
  description: "",
  hasDocuments: false,
  acceptReview: false
};

const orders = [
  ["ORD-20260508-IBR-0018", "Aster Energy Iberia", "Approved", "218,450 EUR", "Standard"],
  ["ORD-20260508-IBR-0021", "Northwind Industrial", "Blocked", "850,000 EUR", "Critical"],
  ["ORD-20260507-IBR-0104", "Helios Logistics", "In review", "92,300 EUR", "High"],
  ["ORD-20260507-IBR-0117", "Fabrikam Medical", "Approved", "44,900 EUR", "Low"]
];

const menu: Array<{ label: View; icon: typeof HomeIcon }> = [
  { label: "Inicio", icon: HomeIcon },
  { label: "Ordenes", icon: ClipboardList },
  { label: "Nueva orden", icon: FileText },
  { label: "Validaciones", icon: Layers3 },
  { label: "Ajustes", icon: Settings }
];

export default function Home() {
  const [currentUser, setCurrentUser] = useState<(typeof users)[number] | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [view, setView] = useState<View>("Inicio");
  const [form, setForm] = useState<FormData>(emptyOrder);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [showToast, setShowToast] = useState(true);
  const [loadingTable, setLoadingTable] = useState(false);

  const filteredOrders = useMemo(() => orders.filter((row) => row.join(" ").toLowerCase().includes(search.toLowerCase())), [search]);

  function login() {
    setLoginError("");
    setLoginLoading(true);
    window.setTimeout(() => {
      const found = users.find((user) => user.email === email && user.password === password);
      setLoginLoading(false);
      if (!found) {
        setLoginError("Usuario o contrasena no validos.");
        return;
      }
      setCurrentUser(found);
      setView("Inicio");
    }, 550);
  }

  function update<K extends keyof FormData>(field: K, value: FormData[K]) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setOrderNumber("");
  }

  function validate(data: FormData) {
    const next: Errors = {};
    const amount = Number(data.amount);
    if (data.companyName.trim().length < 4) next.companyName = "Introduce una razon social valida.";
    if (!/^[A-Z][0-9]{8}$/.test(data.taxId)) next.taxId = "Formato esperado: A12345678.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) next.email = "Email no valido.";
    if (!/^POL-2026-[0-9]{6}$/.test(data.policyNumber)) next.policyNumber = "Formato esperado: POL-2026-XXXXXX.";
    if (!data.productLine) next.productLine = "Selecciona una linea.";
    if (!data.priority) next.priority = "Selecciona prioridad.";
    if (!data.country) next.country = "Selecciona pais.";
    if (!Number.isFinite(amount) || amount < 1000 || amount > 500000) next.amount = "Importe entre 1.000 y 500.000.";
    if (data.description.trim().length < 80) next.description = "Minimo 80 caracteres.";
    if (!data.hasDocuments) next.hasDocuments = "Marca que existen documentos.";
    if (!data.acceptReview) next.acceptReview = "Confirma la revision.";
    return next;
  }

  function submitOrder() {
    setSubmitted(true);
    const next = validate(form);
    setErrors(next);
    if (Object.keys(next).length) return;
    setGenerating(true);
    window.setTimeout(() => {
      setGenerating(false);
      setOrderNumber("ORD-20260508-IBR-884219-0473");
      setShowToast(true);
    }, 900);
  }

  function simulateTableReload() {
    setLoadingTable(true);
    window.setTimeout(() => setLoadingTable(false), 900);
  }

  if (!currentUser) {
    return (
      <main className="flex min-h-screen bg-[#eef3f8]">
        <section className="hidden min-h-screen w-[48%] flex-col justify-between bg-[#12305d] p-12 text-white lg:flex">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-md bg-white text-blue-800">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <div className="text-lg font-semibold">TestFlow Demo Web</div>
              <div className="text-sm text-blue-100">Playwright automation showcase</div>
            </div>
          </div>
          <div className="max-w-xl">
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.18em] text-blue-200">Login empresarial</p>
            <h1 className="text-4xl font-semibold leading-tight">App demo con menus, formularios, tablas, modales y validaciones.</h1>
            <p className="mt-5 text-lg leading-8 text-blue-100">
              Pensada para ensenar TestFlow sobre casos habituales de Playwright: inputs, selects, checkboxes, busqueda, waits, errores y assertions.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 text-sm text-blue-50">
            <Metric label="Usuarios" value="3" />
            <Metric label="Menus" value="5" />
            <Metric label="Flujo" value="< 1 min" />
          </div>
        </section>

        <section className="flex min-h-screen flex-1 items-center justify-center px-6">
          <Panel className="w-full max-w-md border-slate-200 bg-white p-7 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-950">Acceso a la demo</h2>
            <p className="mt-2 text-sm text-slate-500">Introduce un usuario corporativo autorizado para acceder al entorno de pruebas.</p>
            <div className="mt-6 space-y-4">
              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Email
                <Input
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  type="email"
                  autoComplete="username"
                  placeholder="usuario@empresa.com"
                  data-testid="login-email"
                />
              </label>
              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Contrasena
                <Input
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  type="password"
                  autoComplete="current-password"
                  placeholder="Introduce tu contrasena"
                  data-testid="login-password"
                />
              </label>
              <div className="flex items-center justify-between text-sm text-slate-600">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="accent-blue-700" data-testid="remember-device" />
                  Recordar dispositivo
                </label>
                <button type="button" className="font-medium text-blue-700">He olvidado mi contrasena</button>
              </div>
              {loginError && <ErrorText message={loginError} />}
              <Button className="w-full" onClick={login} disabled={loginLoading} data-testid="login-submit">
                {loginLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
                Entrar
              </Button>
            </div>
          </Panel>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f4f7fb] text-slate-950">
      <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-blue-700 text-white">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <div className="font-semibold">TestFlow Demo Web</div>
            <div className="text-xs text-slate-500">Sesión: {currentUser.name} · {currentUser.role}</div>
          </div>
        </div>
        <Button variant="ghost" onClick={() => setCurrentUser(null)} data-testid="logout">
          <LogOut className="h-4 w-4" />
          Salir
        </Button>
      </header>

      <div className="grid min-h-[calc(100vh-64px)] lg:grid-cols-[250px_1fr]">
        <aside className="border-r border-slate-200 bg-white p-4">
          <nav className="space-y-1">
            {menu.map((item) => (
              <button
                key={item.label}
                onClick={() => setView(item.label)}
                className={`flex h-10 w-full items-center gap-3 rounded-md px-3 text-left text-sm ${view === item.label ? "bg-blue-50 text-blue-800" : "text-slate-600 hover:bg-slate-50"}`}
                data-testid={`menu-${item.label.toLowerCase().replace(" ", "-")}`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        <section className="space-y-5 p-6">
          {view === "Inicio" && <HomeView setView={setView} />}
          {view === "Ordenes" && (
            <OrdersView
              search={search}
              setSearch={setSearch}
              filteredOrders={filteredOrders}
              loading={loadingTable}
              reload={simulateTableReload}
              openModal={() => setShowModal(true)}
            />
          )}
          {view === "Nueva orden" && (
            <OrderForm
              form={form}
              errors={errors}
              update={update}
              submitted={submitted}
              generating={generating}
              orderNumber={orderNumber}
              reset={() => { setForm(emptyOrder); setErrors({}); setOrderNumber(""); setSubmitted(false); }}
              submit={submitOrder}
            />
          )}
          {view === "Validaciones" && <ValidationView />}
          {view === "Ajustes" && <SettingsView />}
        </section>
      </div>

      {showModal && <DetailsModal close={() => setShowModal(false)} />}
      {showToast && orderNumber && <Toast message={`Orden generada: ${orderNumber}`} close={() => setShowToast(false)} />}
    </main>
  );
}

function HomeView({ setView }: { setView: (view: View) => void }) {
  return (
    <>
      <Panel className="border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-medium text-blue-700">Escenario para ensenar TestFlow</p>
        <h1 className="mt-2 text-2xl font-semibold">Recorrido completo de automatizacion web</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
          Navega por menus, filtra tablas, abre modales, rellena formularios con validaciones, usa checkboxes y genera un numero de orden estable para assertions.
        </p>
        <div className="mt-5 flex gap-2">
          <Button onClick={() => setView("Nueva orden")} data-testid="start-main-flow">Iniciar flujo principal</Button>
          <Button variant="secondary" onClick={() => setView("Ordenes")}>Ver tabla</Button>
        </div>
      </Panel>
      <div className="grid gap-4 md:grid-cols-4">
        <DemoCard title="Inputs" text="Texto, email, numeros y areas largas." />
        <DemoCard title="Selects" text="Pais, prioridad y linea de producto." />
        <DemoCard title="Checkboxes" text="Documentos y revision final." />
        <DemoCard title="Async" text="Login, recarga de tabla y orden final." />
      </div>
    </>
  );
}

function OrdersView(props: { search: string; setSearch: (v: string) => void; filteredOrders: string[][]; loading: boolean; reload: () => void; openModal: () => void }) {
  return (
    <Panel className="overflow-hidden border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-4">
        <div>
          <h1 className="font-semibold">Ordenes existentes</h1>
          <p className="text-sm text-slate-500">Tabla para pruebas de busqueda, filas, badges y modal de detalle.</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <Input className="w-72 border-slate-300 bg-white pl-9" value={props.search} onChange={(e) => props.setSearch(e.target.value)} placeholder="Buscar orden o cliente" data-testid="orders-search" />
          </div>
          <Button variant="secondary" onClick={props.reload} data-testid="reload-orders">Recargar</Button>
        </div>
      </div>
      <table className="w-full text-sm">
        <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
          <tr><th className="px-4 py-3">Orden</th><th>Cliente</th><th>Estado</th><th>Importe</th><th>Prioridad</th><th></th></tr>
        </thead>
        <tbody>
          {props.loading ? Array.from({ length: 4 }, (_, i) => <tr key={i}><td colSpan={6} className="px-4 py-4"><Skeleton className="h-8 w-full bg-slate-100" /></td></tr>) :
            props.filteredOrders.map((row) => (
              <tr key={row[0]} className="border-t border-slate-100">
                {row.map((cell, index) => <td key={cell} className="px-4 py-4">{index === 2 ? <StatusBadge status={cell} /> : cell}</td>)}
                <td className="px-4 py-4 text-right"><Button size="sm" variant="secondary" onClick={props.openModal} data-testid="open-details">Detalle</Button></td>
              </tr>
            ))}
        </tbody>
      </table>
    </Panel>
  );
}

function OrderForm(props: {
  form: FormData; errors: Errors; update: <K extends keyof FormData>(field: K, value: FormData[K]) => void; submitted: boolean; generating: boolean; orderNumber: string;
  reset: () => void; submit: () => void;
}) {
  return (
    <div className="space-y-5">
      <Panel className="border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold">Nueva orden de servicio</h1>
            <p className="mt-2 text-sm text-slate-600">Formulario con campos de texto, desplegables, checkboxes y validacion completa.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={props.reset} data-testid="clear-form">Limpiar formulario</Button>
          </div>
        </div>
      </Panel>

      <FormSection title="Datos del cliente">
        <TextField label="Razon social" field="companyName" value={props.form.companyName} error={props.errors.companyName} update={props.update} />
        <TextField label="CIF" field="taxId" value={props.form.taxId} error={props.errors.taxId} update={props.update} />
        <TextField label="Email" field="email" value={props.form.email} error={props.errors.email} update={props.update} />
        <TextField label="Poliza" field="policyNumber" value={props.form.policyNumber} error={props.errors.policyNumber} update={props.update} />
      </FormSection>
      <FormSection title="Clasificacion">
        <SelectField label="Linea de producto" field="productLine" value={props.form.productLine} error={props.errors.productLine} update={props.update} options={["Corporate property", "Fleet", "Cyber risk", "Workers compensation"]} />
        <SelectField label="Prioridad" field="priority" value={props.form.priority} error={props.errors.priority} update={props.update} options={["Low", "Standard", "High", "Critical"]} />
        <SelectField label="Pais" field="country" value={props.form.country} error={props.errors.country} update={props.update} options={["Spain", "Portugal", "France", "Germany"]} />
        <TextField label="Importe estimado" field="amount" value={props.form.amount} error={props.errors.amount} update={props.update} />
      </FormSection>
      <Panel className="border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 font-semibold">Descripcion y controles</h2>
        <TextareaField label="Descripcion" field="description" value={props.form.description} error={props.errors.description} update={props.update} />
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <CheckboxField label="Existen documentos adjuntos" field="hasDocuments" checked={props.form.hasDocuments} error={props.errors.hasDocuments} update={props.update} />
          <CheckboxField label="Revision operativa confirmada" field="acceptReview" checked={props.form.acceptReview} error={props.errors.acceptReview} update={props.update} />
        </div>
      </Panel>
      <Panel className="border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div className="text-sm text-slate-600">{props.submitted && Object.keys(props.errors).length ? `${Object.keys(props.errors).length} errores de validacion` : "Listo para validar"}</div>
          <Button onClick={props.submit} disabled={props.generating} data-testid="submit-order">
            {props.generating ? <Loader2 className="h-4 w-4 animate-spin" /> : <PackageCheck className="h-4 w-4" />}
            Validar y generar orden
          </Button>
        </div>
      </Panel>
      {props.orderNumber && (
        <Panel className="border-emerald-200 bg-emerald-50 p-5 shadow-sm" data-testid="order-success">
          <div className="font-semibold text-emerald-950">Orden generada correctamente</div>
          <div className="mt-1 font-mono text-lg text-emerald-900" data-testid="order-number">{props.orderNumber}</div>
        </Panel>
      )}
    </div>
  );
}

function ValidationView() {
  return (
    <Panel className="border-slate-200 bg-white p-5 shadow-sm">
      <h1 className="font-semibold">Validaciones disponibles</h1>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {["Required fields", "Email format", "Policy pattern", "Amount range", "Checkbox state", "Final order assertion"].map((item) => (
          <div key={item} className="rounded-md border border-slate-200 bg-slate-50 p-4 text-sm">
            <CheckCircle2 className="mb-3 h-5 w-5 text-blue-700" />
            {item}
          </div>
        ))}
      </div>
    </Panel>
  );
}

function SettingsView() {
  return (
    <Panel className="border-slate-200 bg-white p-5 shadow-sm">
      <h1 className="font-semibold">Ajustes de demo</h1>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {["Mostrar toasts", "Simular latencia", "Activar modo auditor", "Guardar evidencias"].map((item, index) => (
          <label key={item} className="flex items-center justify-between rounded-md border border-slate-200 bg-slate-50 p-3 text-sm">
            <span className="flex items-center gap-2"><SlidersHorizontal className="h-4 w-4 text-blue-700" />{item}</span>
            <input type="checkbox" defaultChecked={index < 2} className="accent-blue-700" data-testid={`setting-${index}`} />
          </label>
        ))}
      </div>
    </Panel>
  );
}

function DetailsModal({ close }: { close: () => void }) {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/40 p-4">
      <Panel className="w-full max-w-lg border-slate-200 bg-white p-5 shadow-lg" data-testid="details-modal">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">Detalle de orden</h2>
          <Button size="icon" variant="ghost" onClick={close} data-testid="close-modal"><X className="h-4 w-4" /></Button>
        </div>
        <div className="mt-4 space-y-3 text-sm text-slate-600">
          <p>Orden: ORD-20260508-IBR-0018</p>
          <p>Cliente: Aster Energy Iberia</p>
          <p>Estado: Approved</p>
        </div>
      </Panel>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return <div className="rounded-md border border-white/20 bg-white/10 p-3"><div className="text-2xl font-semibold">{value}</div><div className="text-xs text-blue-100">{label}</div></div>;
}

function DemoCard({ title, text }: { title: string; text: string }) {
  return <Panel className="border-slate-200 bg-white p-5 shadow-sm"><div className="font-semibold">{title}</div><div className="mt-2 text-sm text-slate-600">{text}</div></Panel>;
}

function FormSection({ title, children }: { title: string; children: React.ReactNode }) {
  return <Panel className="border-slate-200 bg-white p-5 shadow-sm"><h2 className="mb-4 font-semibold">{title}</h2><div className="grid gap-4 md:grid-cols-2">{children}</div></Panel>;
}

function TextField({ label, field, value, error, update }: { label: string; field: keyof FormData; value: string; error?: string; update: <K extends keyof FormData>(field: K, value: FormData[K]) => void }) {
  return (
    <label className="grid gap-2 text-sm font-medium text-slate-700">
      {label}
      <Input value={value} onChange={(e) => update(field, e.target.value as FormData[typeof field])} className={error ? "border-red-300 bg-red-50" : "border-slate-300 bg-white"} data-testid={`field-${field}`} />
      {error && <ErrorText message={error} />}
    </label>
  );
}

function SelectField({ label, field, value, error, update, options }: { label: string; field: keyof FormData; value: string; error?: string; update: <K extends keyof FormData>(field: K, value: FormData[K]) => void; options: string[] }) {
  return (
    <label className="grid gap-2 text-sm font-medium text-slate-700">
      {label}
      <Select value={value} onChange={(e) => update(field, e.target.value as FormData[typeof field])} className={error ? "border-red-300 bg-red-50" : "border-slate-300 bg-white"} data-testid={`field-${field}`}>
        <option value="">Selecciona una opcion</option>
        {options.map((option) => <option key={option}>{option}</option>)}
      </Select>
      {error && <ErrorText message={error} />}
    </label>
  );
}

function TextareaField({ label, field, value, error, update }: { label: string; field: keyof FormData; value: string; error?: string; update: <K extends keyof FormData>(field: K, value: FormData[K]) => void }) {
  return (
    <label className="grid gap-2 text-sm font-medium text-slate-700">
      {label}
      <textarea value={value} onChange={(e) => update(field, e.target.value as FormData[typeof field])} className={`min-h-24 rounded-md border px-3 py-2 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100 ${error ? "border-red-300 bg-red-50" : "border-slate-300 bg-white"}`} data-testid={`field-${field}`} />
      {error && <ErrorText message={error} />}
    </label>
  );
}

function CheckboxField({ label, field, checked, error, update }: { label: string; field: keyof FormData; checked: boolean; error?: string; update: <K extends keyof FormData>(field: K, value: FormData[K]) => void }) {
  return (
    <label className={`flex items-start gap-3 rounded-md border p-3 text-sm ${error ? "border-red-300 bg-red-50" : "border-slate-200 bg-slate-50"}`}>
      <input type="checkbox" checked={checked} onChange={(e) => update(field, e.target.checked as FormData[typeof field])} className="mt-1 accent-blue-700" data-testid={`field-${field}`} />
      <span>{label}{error && <ErrorText message={error} />}</span>
    </label>
  );
}

function StatusBadge({ status }: { status: string }) {
  const tone = status === "Approved" ? "green" : status === "Blocked" ? "red" : "amber";
  return <Badge tone={tone}>{status}</Badge>;
}

function ErrorText({ message }: { message: string }) {
  return <span className="flex items-center gap-1 text-xs font-medium text-red-700" data-testid="validation-error"><AlertCircle className="h-3.5 w-3.5" />{message}</span>;
}

function Toast({ message, close }: { message: string; close: () => void }) {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex max-w-sm items-center gap-3 rounded-md border border-slate-200 bg-white p-3 text-sm text-slate-800 shadow-lg">
      <Bell className="h-4 w-4 text-blue-700" />
      {message}
      <button onClick={close} aria-label="Cerrar notificacion"><X className="h-4 w-4" /></button>
    </div>
  );
}
