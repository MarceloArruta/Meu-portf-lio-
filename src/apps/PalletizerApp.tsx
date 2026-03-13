import React, { useState } from 'react';
import { 
  Layers, 
  RotateCcw, 
  Plus, 
  AlertCircle, 
  Package, 
  Play, 
  ChevronRight,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Product {
  code: string;
  name: string;
  quantity: number;
}

interface Layer {
  id: number;
  products: Product[];
  completed: boolean;
}

export default function PalletizerApp() {
  const [input, setInput] = useState('');
  const [products, setProducts] = useState<Product[]>([
    { code: '100002199', name: 'Caixa Master A1', quantity: 12 },
    { code: '100002202', name: 'Pacote Econômico B2', quantity: 8 },
    { code: '100002300', name: 'Palete Padrão Euro', quantity: 2 },
  ]);
  const [layers, setLayers] = useState<Layer[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Dados representativos para demonstração
  const mockDatabase: Record<string, string> = {
    '100002199': 'Caixa Master A1',
    '100002202': 'Pacote Econômico B2',
    '100002300': 'Palete Padrão Euro',
  };

  const addProducts = () => {
    const codes = input.split(/[\s,]+/).filter(c => c.trim());
    const newProducts: Product[] = [];
    let errorMsg = '';

    codes.forEach(code => {
      if (mockDatabase[code]) {
        newProducts.push({
          code,
          name: mockDatabase[code],
          quantity: 1
        });
      } else {
        errorMsg += `${code} `;
      }
    });

    if (errorMsg) {
      setError(errorMsg.trim());
    } else {
      setError(null);
      setProducts([...products, ...newProducts]);
      setInput('');
    }
  };

  const generatePallet = () => {
    if (products.length === 0) return;
    
    // Lógica representativa de geração de camadas
    const newLayers: Layer[] = [
      { id: 1, products: products.slice(0, Math.ceil(products.length / 2)), completed: false },
      { id: 2, products: products.slice(Math.ceil(products.length / 2)), completed: false }
    ].filter(l => l.products.length > 0);

    setLayers(newLayers);
  };

  const toggleLayer = (id: number) => {
    setLayers(layers.map(l => l.id === id ? { ...l, completed: !l.completed } : l));
  };

  const clearAll = () => {
    setProducts([]);
    setLayers([]);
    setInput('');
    setError(null);
  };

  return (
    <div className="p-4 md:p-8 bg-slate-50 min-h-full font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Cabeçalho */}
        <header className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
              <Layers className="text-indigo-600" />
              Paletizador
            </h1>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Otimização de Carga v2.0</p>
          </div>
          <button 
            onClick={clearAll}
            className="p-2 bg-white border border-slate-200 rounded-lg shadow-sm hover:bg-slate-50 transition-colors"
          >
            <RotateCcw className="w-5 h-5 text-slate-600" />
          </button>
        </header>

        {/* Nota de Sistema Representativo */}
        <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl flex items-center gap-3 text-amber-800 text-sm">
          <AlertCircle size={18} className="shrink-0" />
          <p><strong>Observação:</strong> Este é um sistema representativo para demonstração visual.</p>
        </div>

        {/* Entrada de Códigos */}
        <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
          <div className="flex items-center gap-2 text-indigo-600 font-bold">
            <Plus className="w-5 h-5" />
            <h2>Adicionar Produtos</h2>
          </div>
          <textarea 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Cole os códigos aqui (ex: 100002199 100002202)" 
            className="w-full h-24 p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-indigo-500 resize-none transition-all"
          />
          <button 
            onClick={addProducts}
            className="w-full py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
          >
            Adicionar à Lista
          </button>

          {/* Alerta de Erro */}
          <AnimatePresence>
            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm font-medium flex items-start gap-2 overflow-hidden"
              >
                <AlertCircle className="w-5 h-5 shrink-0" />
                <div>
                  <p className="font-bold">Código não encontrado!</p>
                  <p>{error}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Lista de Produtos Adicionados */}
        {products.length > 0 && (
          <motion.section 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden"
          >
            <div className="p-4 bg-slate-50 border-b font-bold text-slate-700 flex justify-between items-center">
              <span className="flex items-center gap-2"><Package className="w-4 h-4" /> Produtos na Fila</span>
              <span className="bg-indigo-100 text-indigo-600 px-2.5 py-0.5 rounded-full text-xs">{products.length}</span>
            </div>
            <div className="divide-y divide-slate-100 max-h-60 overflow-y-auto">
              {products.map((p, i) => (
                <div key={i} className="p-4 flex justify-between items-center hover:bg-slate-50 transition-colors">
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-800">{p.name}</span>
                    <span className="text-xs text-slate-500 font-mono">{p.code}</span>
                  </div>
                  <span className="text-sm font-bold text-indigo-600">x{p.quantity}</span>
                </div>
              ))}
            </div>
            <div className="p-4 border-t bg-slate-50">
              <button 
                onClick={generatePallet}
                className="w-full py-4 bg-emerald-600 text-white font-black text-lg rounded-xl hover:bg-emerald-700 flex items-center justify-center gap-3 shadow-lg shadow-emerald-100 transition-all"
              >
                <Play className="fill-current w-6 h-6" />
                GERAR PALETE
              </button>
            </div>
          </motion.section>
        )}

        {/* Resultados das Camadas */}
        {layers.length > 0 && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-slate-800 font-bold text-xl">
              <ChevronRight className="text-indigo-600" />
              Palete Gerado
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-12">
              {layers.map((layer) => (
                <motion.div
                  key={layer.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  onClick={() => toggleLayer(layer.id)}
                  className={`cursor-pointer border-2 rounded-2xl overflow-hidden transition-all duration-300 ${
                    layer.completed 
                      ? 'border-emerald-500 bg-emerald-50 opacity-70 scale-[0.98]' 
                      : 'border-slate-200 bg-white hover:border-indigo-300 shadow-sm'
                  }`}
                >
                  <div className={`p-3 text-white font-bold text-sm flex justify-between items-center ${
                    layer.completed ? 'bg-emerald-600' : 'bg-slate-800'
                  }`}>
                    <span>CAMADA #{layer.id}</span>
                    {layer.completed && <CheckCircle2 size={16} />}
                  </div>
                  <div className={`p-4 space-y-2 ${layer.completed ? 'grayscale opacity-50' : ''}`}>
                    {layer.products.map((p, i) => (
                      <div key={i} className="flex justify-between text-sm">
                        <span className="text-slate-600">{p.name}</span>
                        <span className="font-bold">x{p.quantity}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
