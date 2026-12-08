const services = [
  { id: 'express-parcel', name: 'Express Parcel', icon: 'PackageCheck', description: 'Door-to-door parcel delivery with COD options.', tags: ['24–72h', 'COD'] },
  { id: 'road-freight', name: 'FTL / LTL Road Freight', icon: 'Truck', description: 'Full and part truck loads with GPS tracking.', tags: ['FTL / LTL', 'GPS tracked'] },
  { id: 'air-freight', name: 'Air Freight', icon: 'Plane', description: 'Airport-to-airport movement for urgent cargo.', tags: ['Airport-to-airport', 'Time-critical'] },
  { id: 'ocean-freight', name: 'Ocean Freight FCL / LCL', icon: 'Ship', description: 'FCL and LCL container shipping with port handling.', tags: ['FCL / LCL', 'Port handling'] },
  { id: 'warehousing', name: 'Warehousing and Fulfilment', icon: 'Warehouse', description: 'Storage, pick-pack and cross-docking at key hubs.', tags: ['WMS', 'Pick-pack'] },
  { id: 'last-mile', name: 'Last-Mile Delivery', icon: 'MapPin', description: 'OTP-verified doorstep delivery with electronic POD.', tags: ['OTP delivery', 'ePOD'] },
  { id: 'cold-chain', name: 'Cold Chain', icon: 'Thermometer', description: 'Temperature-controlled movement with IoT monitoring.', tags: ['0–8 °C', 'IoT sensors'] },
  { id: 'customs', name: 'Customs Clearance', icon: 'FileCheck2', description: 'Import/export documents, e-way bills and GST invoicing.', tags: ['Import / export', 'E-way bill'] },
]

export default services
