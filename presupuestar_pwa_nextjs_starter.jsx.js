export default function PresupuestAR(){
  return (
    <main className='min-h-screen bg-gray-50 p-6'>
      <div className='max-w-md mx-auto space-y-6'>
        <section className='bg-white rounded-3xl shadow p-6'>
          <h1 className='text-3xl font-bold'>PresupuestAR</h1>
          <p className='mt-2 text-gray-600'>Presupuestos profesionales en 60 segundos</p>
          <button className='mt-5 w-full rounded-2xl p-4 border font-semibold'>+ Crear presupuesto</button>
        </section>

        <section className='grid grid-cols-2 gap-4'>
          <button className='bg-white rounded-3xl shadow p-6'>👷 Clientes</button>
          <button className='bg-white rounded-3xl shadow p-6'>🧱 Materiales</button>
          <button className='bg-white rounded-3xl shadow p-6'>📄 Historial</button>
          <button className='bg-white rounded-3xl shadow p-6'>✨ Presupuesto IA</button>
        </section>

        <section className='bg-white rounded-3xl shadow p-6 space-y-4'>
          <h2 className='text-xl font-semibold'>Nuevo Presupuesto</h2>
          <input className='w-full border rounded-xl p-3' placeholder='Cliente'/>
          <input className='w-full border rounded-xl p-3' placeholder='Trabajo'/>
          <input className='w-full border rounded-xl p-3' placeholder='Materiales'/>
          <input className='w-full border rounded-xl p-3' placeholder='Mano de obra'/>
          <input className='w-full border rounded-xl p-3' placeholder='Margen %'/>
          <div className='border rounded-2xl p-4'>
            <p>Fórmula de cálculo:</p>
            <p>Total = (Materiales + Mano de obra) × (1 + margen)</p>
            <p className='mt-2 font-semibold'>Resultado estimado: $149.500</p>
          </div>
          <button className='w-full rounded-2xl p-4 border font-semibold'>Calcular presupuesto</button>
        </section>

        <nav className='fixed bottom-4 left-0 right-0 mx-auto max-w-md px-4'>
          <div className='bg-white rounded-3xl shadow p-4 flex justify-around'>
            <span>Inicio</span>
            <span>Presupuestos</span>
            <span>Clientes</span>
            <span>Perfil</span>
          </div>

{/* Integración PDF real (usar jsPDF)
import jsPDF from 'jspdf'
function generarPDF(){
 const doc = new jsPDF();
 doc.text('PRESUPUESTAR - Presupuesto',20,20);
 doc.text('Cliente: Juan Pérez',20,40);
 doc.text('Trabajo: Instalación eléctrica',20,50);
 doc.text('Total: $149.500',20,70);
 doc.save('presupuesto.pdf');
}
Botón Generar PDF llamaría generarPDF()

Integración WhatsApp (web):
window.open(`https://wa.me/549XXXXXXXXXX?text=Te envío mi presupuesto`)

Luego se comparte el PDF generado al cliente.

Integración historial (Supabase):
Tabla presupuestos:
- id
- cliente
- trabajo
- total
- fecha
- estado

Cada presupuesto guardado aparece en Historial.
*/
        </nav>
      </div>
    </main>
  )
}
