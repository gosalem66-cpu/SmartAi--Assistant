import React from 'react'

export default function Home({onStart}){
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-sky-50 to-white p-6">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-lg p-8 text-right">
        <header className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sky-500 to-yellow-400 flex items-center justify-center text-white font-bold">SA</div>
            <div>
              <h1 className="text-2xl font-bold">SmartAi</h1>
              <p className="text-sm text-gray-600">مساعد ذكي متعدد الشخصيات — أسرع، أبسط، وأكثر تخصيصًا.</p>
            </div>
          </div>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section>
            <h2 className="text-lg font-semibold mb-2">لماذا SmartAi؟</h2>
            <ul className="list-disc pr-5 text-gray-700 space-y-2">
              <li>شخصيات متعددة (خبير دراسي، طبي، كاتب...)</li>
              <li>وضع ليلي/نهاري، حفظ المحادثات تلقائيًا</li>
              <li>واجهة عربية كاملة وسريعة</li>
              <li>سهل النشر على Vercel / Render</li>
            </ul>
            <div className="mt-6 flex gap-3">
              <select id="persona" className="border rounded px-3 py-2" defaultValue="مساعد عام">
                <option>مساعد عام</option>
                <option>خبير دراسي</option>
                <option>مدرب تطوير ذاتي</option>
                <option>كاتب محتوى</option>
                <option>طبيب افتراضي</option>
              </select>
              <button className="px-4 py-2 rounded bg-sky-600 text-white" onClick={()=>{
                const p = document.getElementById('persona').value
                onStart(p)
              }}>ابدأ الآن</button>
            </div>
          </section>

          <section className="bg-slate-50 rounded p-4">
            <h3 className="font-semibold mb-2">مثال سريع</h3>
            <div className="space-y-3 text-gray-800">
              <div className="p-3 bg-white rounded shadow-sm">
                <div className="text-sm">المستخدم: كيف أذاكر رياضيات بكفاءة؟</div>
                <div className="text-sm text-sky-600 mt-2">SmartAi: استخدم تقنية الـ Pomodoro... (نصيحة سريعة)</div>
              </div>
              <div className="p-3 bg-white rounded shadow-sm">
                <div className="text-sm">المستخدم: اكتب لي مقال ٣ فقرات عن الذكاء الاصطناعي</div>
                <div className="text-sm text-sky-600 mt-2">SmartAi: مقدمة قصيرة + نقاط رئيسية + خاتمة مقترحة.</div>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-4">الواجهة بالعربية والألوان الأزرق والذهبي لتعطي مظهر احترافي وعصري.</p>
          </section>
        </main>

        <footer className="mt-6 text-center text-gray-500 text-sm">
          <p>تم إعداد SmartAi — جاهز للتخصيص والنشر.</p>
        </footer>
      </div>
    </div>
  )
}
