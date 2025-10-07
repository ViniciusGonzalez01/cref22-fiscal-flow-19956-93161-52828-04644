import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Fiscalizacao } from '@/types/fiscalizacao';
import { Card } from '@/components/ui/card';
import { Route } from 'lucide-react';

interface MapRotaFiscalizacaoProps {
  fiscalizacoes: Fiscalizacao[];
  onFiscalizacaoClick?: (fisc: Fiscalizacao) => void;
}

// Coordenadas aproximadas das cidades do Espírito Santo (lat, lng)
const COORDENADAS_CIDADES: Record<string, [number, number]> = {
  'Linhares': [-19.3911, -40.0719],
  'Vila Velha': [-20.3297, -40.2925],
  'Vitória': [-20.3155, -40.3089],
  'Colatina': [-19.5397, -40.6308],
  'Serra': [-20.1287, -40.3078],
  'Cariacica': [-20.2622, -40.4175],
  'Cachoeiro de Itapemirim': [-20.8489, -41.1128],
};

// Fix para os ícones do Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Criar ícones numerados customizados
const createNumberedIcon = (number: number) => {
  return L.divIcon({
    className: 'custom-numbered-icon',
    html: `
      <div style="
        position: relative;
        width: 32px;
        height: 32px;
      ">
        <div style="
          position: absolute;
          top: 0;
          left: 0;
          width: 32px;
          height: 32px;
          background-color: hsl(190 51% 25%);
          border-radius: 50% 50% 50% 0;
          transform: rotate(-45deg);
          border: 3px solid white;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        "></div>
        <div style="
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -60%);
          color: white;
          font-weight: bold;
          font-size: 14px;
          z-index: 1;
        ">${number}</div>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });
};

export function MapRotaFiscalizacao({ fiscalizacoes, onFiscalizacaoClick }: MapRotaFiscalizacaoProps) {
  const [rotaOtimizada, setRotaOtimizada] = useState<Fiscalizacao[]>([]);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layersRef = useRef<{ markers: L.LayerGroup | null; route: L.Polyline | null }>({ markers: null, route: null });

  // Calcular rota otimizada (algoritmo simples de vizinho mais próximo)
  const calcularRotaOtimizada = (fiscalizacoesAgendadas: Fiscalizacao[]) => {
    if (fiscalizacoesAgendadas.length === 0) return [];

    const rota: Fiscalizacao[] = [];
    const visitadas = new Set<string>();
    let atual = fiscalizacoesAgendadas[0];
    rota.push(atual);
    visitadas.add(atual.id);

    while (visitadas.size < fiscalizacoesAgendadas.length) {
      let maisProxima: Fiscalizacao | null = null;
      let menorDistancia = Infinity;

      const coordAtual = COORDENADAS_CIDADES[atual.estabelecimento.cidade];
      if (!coordAtual) {
        break;
      }

      for (const fisc of fiscalizacoesAgendadas) {
        if (visitadas.has(fisc.id)) continue;

        const coordFisc = COORDENADAS_CIDADES[fisc.estabelecimento.cidade];
        if (!coordFisc) continue;

        const distancia = Math.sqrt(
          Math.pow(coordAtual[0] - coordFisc[0], 2) +
          Math.pow(coordAtual[1] - coordFisc[1], 2)
        );

        if (distancia < menorDistancia) {
          menorDistancia = distancia;
          maisProxima = fisc;
        }
      }

      if (maisProxima) {
        rota.push(maisProxima);
        visitadas.add(maisProxima.id);
        atual = maisProxima;
      } else {
        break;
      }
    }

    return rota;
  };

  useEffect(() => {
    // Filtrar apenas fiscalizações agendadas
    const fiscalizacoesAgendadas = fiscalizacoes.filter(f => f.status === 'Agendada');
    
    // Calcular rota otimizada
    const rota = calcularRotaOtimizada(fiscalizacoesAgendadas);
    setRotaOtimizada(rota);
  }, [fiscalizacoes]);

  // Inicializa o mapa Leaflet uma única vez
  useEffect(() => {
    if (!mapRef.current && mapContainerRef.current) {
      mapRef.current = L.map(mapContainerRef.current).setView([-20.3155, -40.3089], 8);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(mapRef.current);
    }

    return () => {
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  // Atualiza marcadores e rota quando a lista otimizada muda
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // Limpar camadas anteriores
    if (layersRef.current.markers) {
      layersRef.current.markers.removeFrom(map);
    }
    if (layersRef.current.route) {
      layersRef.current.route.removeFrom(map);
    }

    const markersLayer = L.layerGroup();

    rotaOtimizada.forEach((fisc, index) => {
      const coords = COORDENADAS_CIDADES[fisc.estabelecimento.cidade];
      if (!coords) return;

      const marker = L.marker(coords, { icon: createNumberedIcon(index + 1) })
        .bindPopup(`
          <div style="padding:8px">
            <div style="font-weight:700;margin-bottom:4px">#${index + 1} - ${fisc.estabelecimento.nomeFantasia}</div>
            <div style="font-size:12px;margin-bottom:2px">${fisc.estabelecimento.endereco}</div>
            <div style="font-size:12px;margin-bottom:2px">${fisc.estabelecimento.cidade}</div>
            <div style="font-size:12px;color:#6b7280">Tipo: ${fisc.tipoFiscalizacao}</div>
          </div>
        `)
        .on('click', () => onFiscalizacaoClick?.(fisc));

      marker.addTo(markersLayer);
    });

    markersLayer.addTo(map);

    let route: L.Polyline | null = null;
    const coordsList = rotaOtimizada
      .map(f => COORDENADAS_CIDADES[f.estabelecimento.cidade])
      .filter(Boolean) as [number, number][];

    if (coordsList.length > 1) {
      route = L.polyline(coordsList, { color: 'hsl(190 51% 25%)', weight: 3, opacity: 0.7 }).addTo(map);
      map.fitBounds(route.getBounds(), { padding: [32, 32] });
    }

    layersRef.current = { markers: markersLayer, route };
  }, [rotaOtimizada, onFiscalizacaoClick]);


  return (
    <div className="space-y-4">
      {rotaOtimizada.length > 0 && (
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <Route className="h-5 w-5 text-primary" />
            <h3 className="font-semibold">Rota Otimizada ({rotaOtimizada.length} paradas)</h3>
          </div>
          <div className="space-y-2">
            {rotaOtimizada.map((fisc, index) => (
              <div 
                key={fisc.id} 
                className="flex items-center gap-3 p-2 rounded hover:bg-muted cursor-pointer transition-all hover:shadow-sm"
                onClick={() => onFiscalizacaoClick?.(fisc)}
              >
                <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm font-bold">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{fisc.estabelecimento.nomeFantasia}</p>
                  <p className="text-xs text-muted-foreground">{fisc.estabelecimento.cidade}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      <Card className="p-0 overflow-hidden">
        <div
          ref={mapContainerRef}
          className="w-full h-[500px] rounded-lg border border-border"
          style={{ boxShadow: 'var(--shadow-card)' }}
        />
      </Card>
    </div>
  );
}
