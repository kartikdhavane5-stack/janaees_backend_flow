import React, { useMemo, useState } from 'react';
import ReactDOM from 'react-dom';
import { ListOrdered, UserCircle, Calendar, Eye, FileText, ArrowRight, Box, ChevronDown, ChevronRight, Pencil, Upload } from 'lucide-react';
import { PageHeader, StatusBadge, PriorityBadge, DetailDrawer, FulfillmentTag } from '../../components/SharedComponents';
import { orders, OrderType } from '../data/mockData';
import { useNavigate } from 'react-router-dom';
import textEmbImg from '../../assets/textemb.png';
import imageEmbImg from '../../assets/imageemb.png';

const inputS = { width: '100%', border: '1px solid #E2E8F0', borderRadius: 10, padding: 10 } as const;
const grid2S = { display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 } as const;
const grid3S = { display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 12 } as const;
const titleS = { fontWeight: 700, color: '#0F172A' } as const;

export default function CSRAssignedOrders() {
  const data = useMemo(() => orders.filter(o => o.status === 'Assigned'), []);
  const [newOrderOpen, setNewOrderOpen] = useState<boolean>(false);
  const [selectedRow] = useState<any | null>(null);
  const [orderIdQuery, setOrderIdQuery] = useState<string>('');
  const tableColumns = [
    { key: 'id', label: 'Order ID' },
    { key: 'customerName', label: 'Customer Name' },
    { key: 'type', label: 'Order Type' },
    { key: 'status', label: 'Status', render: (row: any) => <span className={`badge ${row.status === 'Delivered' ? 'badge-dispatched' : row.status === 'Escalated' ? 'badge-failed' : 'badge-pending'}`}>{row.status}</span> },
    { key: 'assignedCsr', label: 'Assigned CSR' },
    { key: 'date', label: 'Date' },
  ];

  return (
    <div className="page-container">
      <PageHeader
        title="Assigned Orders"
        subtitle="Orders currently assigned to CSR team"
      />
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <div className="search-input" style={{ minWidth: 240 }}>
          <ListOrdered size={16} />
          <input
            placeholder="Filter by Order ID or Name..."
            value={orderIdQuery}
            onChange={e => setOrderIdQuery(e.target.value)}
          />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6">
        {data
          .filter((o: any) => {
            const q = orderIdQuery.toLowerCase().trim();
            if (!q) return true;
            return o.id.toLowerCase().includes(q) || (o.customerName || '').toLowerCase().includes(q);
          })
          .map((o: any) => (
          <OrderCard key={o.id} order={o} />
        ))}
      </div>
      {/* Assigned Orders table removed per request */}

      <DetailDrawer isOpen={newOrderOpen} onClose={() => setNewOrderOpen(false)} title="Create New Order">
        <NewOrderForm initial={{ id: '', customerName: '', type: 'Direct', assignedCsr: '', date: '' }} onClose={() => setNewOrderOpen(false)} />
      </DetailDrawer>
    </div>
  );
}

function NewOrderForm({ initial, onClose }: { initial: { id: string, customerName: string, type: OrderType, assignedCsr: string, date: string }, onClose: () => void }) {
  const [id, setId] = useState<string>(initial.id);
  const [customerName, setCustomerName] = useState<string>(initial.customerName);
  const [type, setType] = useState<OrderType>(initial.type);
  const [assignedCsr, setAssignedCsr] = useState<string>(initial.assignedCsr);
  const [date, setDate] = useState<string>(initial.date);

  const submit = () => {
    onClose();
  };

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <div style={grid2S}>
        <input className="form-input" placeholder="Order ID" value={id} onChange={e => setId(e.target.value)} />
        <input className="form-input" placeholder="Customer Name" value={customerName} onChange={e => setCustomerName(e.target.value)} />
      </div>
      <div style={grid2S}>
        <select className="form-select" value={type} onChange={e => setType(e.target.value as OrderType)}>
          <option value="Direct">Direct</option>
          <option value="Try Before Buy">Try Before Buy</option>
          <option value="Customized">Customized</option>
          <option value="Bulk">Bulk</option>
        </select>
        <input className="form-input" placeholder="Assigned CSR" value={assignedCsr} onChange={e => setAssignedCsr(e.target.value)} />
      </div>
      <input className="form-input" type="date" placeholder="Date" value={date} onChange={e => setDate(e.target.value)} />
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
        <button className="btn btn-secondary btn-sm" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary btn-sm" onClick={submit}>Create</button>
      </div>
    </div>
  );
}
function EmbroiderySlipModal({ title, onClose, onSubmit, orderIdDefault, customerNameDefault }: {
  title: string,
  onClose: () => void,
  onSubmit: (data: any) => void,
  orderIdDefault?: string,
  customerNameDefault?: string
}) {
  const [orderNumber, setOrderNumber] = useState(orderIdDefault || '');
  const [estimatedCollectionDate, setEstimatedCollectionDate] = useState('');
  const [customerName, setCustomerName] = useState(customerNameDefault || '');
  const [telephone, setTelephone] = useState('');
  const [email, setEmail] = useState('');
  const [garmentDetails, setGarmentDetails] = useState('');
  const [designs, setDesigns] = useState<Array<{ name: string; placement: string }>>([
    { name: '', placement: '' },
    { name: '', placement: '' },
    { name: '', placement: '' }
  ]);
  const [threadColor, setThreadColor] = useState('');
  const [fontStyle, setFontStyle] = useState('');
  const [setupRequired, setSetupRequired] = useState(false);
  const [editDesign, setEditDesign] = useState(false);
  const [rushRequired, setRushRequired] = useState(false);
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [placementFile, setPlacementFile] = useState<File | null>(null);
  const [employeeSignatureFile, setEmployeeSignatureFile] = useState<File | null>(null);
  const [employeeSignatureDate, setEmployeeSignatureDate] = useState(new Date().toISOString().slice(0,10));
  const [customerSignatureFile, setCustomerSignatureFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<{[k:string]: string}>({});
  const [embroideryTypes, setEmbroideryTypes] = useState<string[]>([]);
  const [embDropdownOpen, setEmbDropdownOpen] = useState<boolean>(false);
  const [embSearch, setEmbSearch] = useState<string>('');
  const [textContent, setTextContent] = useState('');
  const [fontFamily, setFontFamily] = useState('Arial');
  const [fontSize, setFontSize] = useState<number>(16);
  const [textThreadColor, setTextThreadColor] = useState<string>('#000000');
  const [threadType, setThreadType] = useState<string>('Polyester');
  const [textPlacement, setTextPlacement] = useState<string>('Left Chest');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageHeight, setImageHeight] = useState<number>(0);
  const [imageWidth, setImageWidth] = useState<number>(0);
  const [imagePlacement, setImagePlacement] = useState<string>('Left Chest');
  const [imagePosX, setImagePosX] = useState<number>(50);
  const [imagePosY, setImagePosY] = useState<number>(50);
  const [editEmbOpen, setEditEmbOpen] = useState<boolean>(false);

  const phoneValid = (v: string) => /^[+]?[\d\s\-().]{7,}$/.test(v.trim());
  const emailValid = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

  const validate = () => {
    const e: {[k:string]: string} = {};
    if (!orderNumber.trim()) e.orderNumber = 'Required';
    if (!estimatedCollectionDate.trim()) e.estimatedCollectionDate = 'Required';
    if (!customerName.trim()) e.customerName = 'Required';
    if (!telephone.trim() || !phoneValid(telephone)) e.telephone = 'Invalid phone';
    if (!email.trim() || !emailValid(email)) e.email = 'Invalid email';
    if (!garmentDetails.trim()) e.garmentDetails = 'Required';
    const hasAtLeastOneDesign = designs.some(d => d.name.trim() && d.placement.trim());
    if (!hasAtLeastOneDesign) e.designs = 'Add at least one design';
    if (!employeeSignatureFile) e.employeeSignatureFile = 'Required';
    if (!customerSignatureFile) e.customerSignatureFile = 'Required';
    if (embroideryTypes.length === 0) e.embroideryTypes = 'Select at least one type';
    if (embroideryTypes.includes('Text Embroidery')) {
      if (!textContent.trim()) e.textContent = 'Required';
      if (!fontFamily.trim()) e.fontFamily = 'Required';
      if (!fontSize || fontSize <= 0) e.fontSize = 'Enter a valid size';
      if (!textThreadColor) e.textThreadColor = 'Pick a color';
      if (!threadType.trim()) e.threadType = 'Required';
      if (!textPlacement.trim()) e.textPlacement = 'Required';
    }
    if (embroideryTypes.includes('Image Embroidery')) {
      if (!imageFile) e.imageFile = 'Upload an image';
      else if (!['image/png','image/jpeg'].includes(imageFile.type)) e.imageFile = 'Only JPG/PNG allowed';
      if (!imageHeight || imageHeight <= 0) e.imageHeight = 'Required';
      if (!imageWidth || imageWidth <= 0) e.imageWidth = 'Required';
      if (!imagePlacement.trim()) e.imagePlacement = 'Required';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = () => {
    if (!validate()) return;
    onSubmit({
      orderNumber,
      estimatedCollectionDate,
      customer: { name: customerName, telephone, email },
      designs,
      garmentDetails,
      specs: { threadColor, fontStyle, setupRequired, editDesign, rushRequired },
      additionalNotes,
      placementFile: placementFile ? placementFile.name : null,
      embroidery: {
        types: embroideryTypes,
        text: embroideryTypes.includes('Text Embroidery') ? {
          textContent, fontFamily, fontSize, threadColor: textThreadColor, threadType, placement: textPlacement
        } : null,
        image: embroideryTypes.includes('Image Embroidery') ? {
          file: imageFile ? imageFile.name : null, size: { height: imageHeight, width: imageWidth }, placement: imagePlacement, position: { x: imagePosX, y: imagePosY }
        } : null
      },
      signatures: {
        employee: { file: employeeSignatureFile ? employeeSignatureFile.name : null, date: employeeSignatureDate },
        customer: { file: customerSignatureFile ? customerSignatureFile.name : null }
      }
    });
  };

  const updateDesign = (idx: number, field: 'name' | 'placement', value: string) => {
    setDesigns(prev => {
      const next = [...prev];
      next[idx] = { ...next[idx], [field]: value };
      return next;
    });
  };

  const portalRoot = document.getElementById('portal-root') || document.body;
  return ReactDOM.createPortal(
    <>
      <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', zIndex: 9998 }} />
      <div style={{ position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }}>
        <div style={{ background: '#FFFFFF', borderRadius: 12, boxShadow: '0 20px 40px rgba(0,0,0,0.25)', width: 'min(980px, 92vw)', maxHeight: '92vh', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-primary)' }}>{title}</div>
          <button className="btn btn-ghost btn-sm" onClick={onClose}>Close</button>
        </div>
        <div style={{ padding: 20, overflowY: 'auto', display: 'grid', gap: 16 }}>
          <div style={titleS}>Order Information</div>
          <div style={grid2S}>
            <div>
              <input value={orderNumber} onChange={e => setOrderNumber(e.target.value)} placeholder="Order Number" style={inputS} />
              {errors.orderNumber && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.orderNumber}</div>}
            </div>
            <div>
              <input type="date" value={estimatedCollectionDate} onChange={e => setEstimatedCollectionDate(e.target.value)} placeholder="Estimated Collection Date" style={inputS} />
              {errors.estimatedCollectionDate && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.estimatedCollectionDate}</div>}
            </div>
          </div>

          <div style={titleS}>Customer Information</div>
          <div style={grid2S}>
            <div>
              <input value={customerName} onChange={e => setCustomerName(e.target.value)} placeholder="Customer Name" style={inputS} />
              {errors.customerName && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.customerName}</div>}
            </div>
            <div>
              <input value={telephone} onChange={e => setTelephone(e.target.value)} placeholder="Telephone" style={inputS} />
              {errors.telephone && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.telephone}</div>}
            </div>
            <div>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" style={inputS} />
              {errors.email && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.email}</div>}
            </div>
          </div>

          <div style={titleS}>Design Details</div>
          <div style={grid3S}>
            {[0,1,2].map(i => (
              <div key={i} style={{ display: 'grid', gap: 8 }}>
                <div style={{ fontWeight: 600, color: '#64748B' }}>{`Design ${i+1}`}</div>
                <input value={designs[i].name} onChange={e => updateDesign(i, 'name', e.target.value)} placeholder="Design Name" style={inputS} />
                <input value={designs[i].placement} onChange={e => updateDesign(i, 'placement', e.target.value)} placeholder="Placement of Design" style={inputS} />
              </div>
            ))}
          </div>
          {errors.designs && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.designs}</div>}

          <div style={titleS}>Garment Details</div>
          <textarea value={garmentDetails} onChange={e => setGarmentDetails(e.target.value)} placeholder="Garment Type & Quantity" rows={3} className="form-textarea" />
          {errors.garmentDetails && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.garmentDetails}</div>}

          <div style={titleS}>Embroidery Specifications</div>
          <div style={grid3S}>
            <input value={threadColor} onChange={e => setThreadColor(e.target.value)} placeholder="Thread Color" style={inputS} />
            <input value={fontStyle} onChange={e => setFontStyle(e.target.value)} placeholder="Font Style" style={inputS} />
            <div style={{ display: 'grid', gap: 8 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <input type="checkbox" checked={setupRequired} onChange={e => setSetupRequired(e.target.checked)} /> Setup Required
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <input type="checkbox" checked={editDesign} onChange={e => setEditDesign(e.target.checked)} /> Edit Design
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <input type="checkbox" checked={rushRequired} onChange={e => setRushRequired(e.target.checked)} /> Rush Required
              </label>
            </div>
          </div>
          <div style={{ marginTop: 10 }}>
            <div style={titleS}>Embroidery Type</div>
            <div style={{ position: 'relative' }}>
              <button className="form-input" onClick={() => setEmbDropdownOpen(v => !v)} style={{ textAlign: 'left' }}>
                {embroideryTypes.length > 0 ? embroideryTypes.join(', ') : 'Select embroidery types'}
              </button>
              {errors.embroideryTypes && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.embroideryTypes}</div>}
              {embDropdownOpen && (
                <div style={{ position: 'absolute', top: '100%', left: 0, width: '100%', background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 10, boxShadow: '0 8px 18px rgba(0,0,0,0.08)', padding: 10, zIndex: 20 }}>
                  <div className="form-group">
                    <input className="form-input" placeholder="Search..." value={embSearch} onChange={e => setEmbSearch(e.target.value)} />
                  </div>
                  {['Text Embroidery','Image Embroidery'].filter(o => o.toLowerCase().includes(embSearch.toLowerCase())).map(o => (
                    <label key={o} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 4px' }}>
                      <input
                        type="checkbox"
                        checked={embroideryTypes.includes(o)}
                        onChange={e => {
                          const checked = e.target.checked;
                          setEmbroideryTypes(prev => checked ? [...prev, o] : prev.filter(t => t !== o));
                        }}
                      /> {o}
                    </label>
                  ))}
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 8 }}>
                    <button className="btn btn-secondary btn-sm" onClick={() => setEmbDropdownOpen(false)}>Close</button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {embroideryTypes.includes('Text Embroidery') && (
            <div style={{ marginTop: 12, background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 12, padding: 12 }}>
              <div style={{ fontWeight: 700, color: '#0F172A', marginBottom: 8 }}>Text Embroidery Details</div>
              <div style={grid3S}>
                <div>
                  <input className="form-input" placeholder="Text Content" value={textContent} onChange={e => setTextContent(e.target.value)} />
                  {errors.textContent && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.textContent}</div>}
                </div>
                <div>
                  <select className="form-select" value={fontFamily} onChange={e => setFontFamily(e.target.value)}>
                    {['Arial','Roboto','Montserrat','Open Sans','Times New Roman'].map(f => <option key={f} value={f}>{f}</option>)}
                  </select>
                  {errors.fontFamily && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.fontFamily}</div>}
                </div>
                <div>
                  <input className="form-input" type="number" placeholder="Font Size" value={fontSize} onChange={e => setFontSize(Number(e.target.value))} />
                  {errors.fontSize && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.fontSize}</div>}
                </div>
                <div>
                  <input className="form-input" type="color" value={textThreadColor} onChange={e => setTextThreadColor(e.target.value)} />
                  {errors.textThreadColor && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.textThreadColor}</div>}
                </div>
                <div>
                  <select className="form-select" value={threadType} onChange={e => setThreadType(e.target.value)}>
                    {['Polyester','Cotton','Silk'].map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                  {errors.threadType && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.threadType}</div>}
                </div>
                <div>
                  <select className="form-select" value={textPlacement} onChange={e => setTextPlacement(e.target.value)}>
                    {['Left Chest','Right Chest','Front Center','Back Center','Sleeve'].map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                  {errors.textPlacement && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.textPlacement}</div>}
                </div>
              </div>
            </div>
          )}

          {embroideryTypes.includes('Image Embroidery') && (
            <div style={{ marginTop: 12, background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 12, padding: 12 }}>
              <div style={{ fontWeight: 700, color: '#0F172A', marginBottom: 8 }}>Image Embroidery Details</div>
              <div style={grid3S}>
                <div>
                  <input type="file" accept="image/png,image/jpeg" onChange={e => setImageFile(e.target.files ? e.target.files[0] : null)} style={{ width: '100%' }} />
                  {errors.imageFile && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.imageFile}</div>}
                </div>
                <div>
                  <input className="form-input" type="number" placeholder="Height (px)" value={imageHeight} onChange={e => setImageHeight(Number(e.target.value))} />
                  {errors.imageHeight && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.imageHeight}</div>}
                </div>
                <div>
                  <input className="form-input" type="number" placeholder="Width (px)" value={imageWidth} onChange={e => setImageWidth(Number(e.target.value))} />
                  {errors.imageWidth && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.imageWidth}</div>}
                </div>
                <div>
                  <select className="form-select" value={imagePlacement} onChange={e => setImagePlacement(e.target.value)}>
                    {['Left Chest','Right Chest','Front Center','Back Center','Sleeve'].map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                  {errors.imagePlacement && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.imagePlacement}</div>}
                </div>
              </div>
            </div>
          )}

          <div style={titleS}>Additional Information</div>
          <textarea value={additionalNotes} onChange={e => setAdditionalNotes(e.target.value)} placeholder="Additional Notes" rows={3} className="form-textarea" />
          <div>
            <input type="file" accept="image/*,application/pdf" onChange={e => setPlacementFile(e.target.files ? e.target.files[0] : null)} />
          </div>

          <div style={titleS}>Signatures</div>
          <div style={grid2S}>
            <div>
              <input type="file" onChange={e => setEmployeeSignatureFile(e.target.files ? e.target.files[0] : null)} />
              {errors.employeeSignatureFile && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.employeeSignatureFile}</div>}
            </div>
            <input type="date" value={employeeSignatureDate} onChange={e => setEmployeeSignatureDate(e.target.value)} placeholder="Employee Signature Date" style={inputS} />
            <div>
              <input type="file" onChange={e => setCustomerSignatureFile(e.target.files ? e.target.files[0] : null)} />
              {errors.customerSignatureFile && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.customerSignatureFile}</div>}
            </div>
          </div>
        </div>
        <div style={{ padding: '12px 20px', borderTop: '1px solid #E2E8F0', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 8 }}>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-secondary btn-sm" onClick={onClose}>Cancel</button>
            <button className="btn btn-primary btn-sm" onClick={submit}>Submit</button>
          </div>
        </div>
        </div>
        {editEmbOpen && (
          <>
          <div onClick={() => setEditEmbOpen(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', zIndex: 9998 }} />
          <div style={{ position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }}>
          <div style={{ background: '#FFFFFF', borderRadius: 12, boxShadow: '0 24px 48px rgba(0,0,0,0.3)', width: 'min(760px, 92vw)', maxHeight: '88vh', display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '14px 18px', borderBottom: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--text-primary)' }}>Edit Embroidery</div>
              <button className="btn btn-ghost btn-sm" onClick={() => setEditEmbOpen(false)}>Close</button>
            </div>
            <div style={{ padding: 18, overflowY: 'auto', display: 'grid', gap: 12 }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                <span className="badge" style={{ background: '#EEF2FF', color: '#4F46E5' }}>{embroideryTypes.join(' + ') || 'No Type Selected'}</span>
              </div>
              {embroideryTypes.includes('Text Embroidery') && (
                <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 10, padding: 12, display: 'grid', gap: 10 }}>
                  <div style={{ fontWeight: 700, color: '#0F172A' }}>Text</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0,1fr))', gap: 10 }}>
                    <input className="form-input" placeholder="Text Content" value={textContent} onChange={e => setTextContent(e.target.value)} />
                    <select className="form-select" value={fontFamily} onChange={e => setFontFamily(e.target.value)}>
                      {['Arial','Roboto','Montserrat','Open Sans','Times New Roman'].map(f => <option key={f} value={f}>{f}</option>)}
                    </select>
                    <input className="form-input" type="number" placeholder="Font Size" value={fontSize} onChange={e => setFontSize(Number(e.target.value))} />
                    <input className="form-input" type="color" value={textThreadColor} onChange={e => setTextThreadColor(e.target.value)} />
                    <select className="form-select" value={threadType} onChange={e => setThreadType(e.target.value)}>
                      {['Polyester','Cotton','Silk'].map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                    <select className="form-select" value={textPlacement} onChange={e => setTextPlacement(e.target.value)}>
                      {['Left Chest','Right Chest','Front Center','Back Center','Sleeve'].map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                  </div>
                </div>
              )}
              {embroideryTypes.includes('Image Embroidery') && (
                <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 10, padding: 12, display: 'grid', gap: 10 }}>
                  <div style={{ fontWeight: 700, color: '#0F172A' }}>Image</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    <div style={{ border: '1px dashed #E2E8F0', borderRadius: 10, padding: 10, minHeight: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#FAFAFA' }}>
                      {imageFile ? (
                        <img
                          src={URL.createObjectURL(imageFile)}
                          alt="Preview"
                          style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                        />
                      ) : (
                        <div style={{ color: '#64748B' }}>No image selected</div>
                      )}
                    </div>
                    <div style={{ display: 'grid', gap: 8 }}>
                      <input className="form-input" type="file" accept="image/png,image/jpeg" onChange={e => setImageFile(e.target.files ? e.target.files[0] : null)} />
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                        <input className="form-input" type="number" placeholder="Width (px)" value={imageWidth} onChange={e => setImageWidth(Number(e.target.value))} />
                        <input className="form-input" type="number" placeholder="Height (px)" value={imageHeight} onChange={e => setImageHeight(Number(e.target.value))} />
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                        <label style={{ display: 'grid', gap: 6 }}>
                          <span style={{ fontSize: 12, color: '#64748B' }}>Position X (%)</span>
                          <input className="form-input" type="number" min={0} max={100} value={imagePosX} onChange={e => setImagePosX(Number(e.target.value))} />
                        </label>
                        <label style={{ display: 'grid', gap: 6 }}>
                          <span style={{ fontSize: 12, color: '#64748B' }}>Position Y (%)</span>
                          <input className="form-input" type="number" min={0} max={100} value={imagePosY} onChange={e => setImagePosY(Number(e.target.value))} />
                        </label>
                      </div>
                      <select className="form-select" value={imagePlacement} onChange={e => setImagePlacement(e.target.value)}>
                        {['Left Chest','Right Chest','Front Center','Back Center','Sleeve'].map(p => <option key={p} value={p}>{p}</option>)}
                      </select>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div style={{ padding: '12px 18px', borderTop: '1px solid #E2E8F0', display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
              <button className="btn btn-secondary btn-sm" onClick={() => setEditEmbOpen(false)}>Close</button>
              <button className="btn btn-primary btn-sm" onClick={() => setEditEmbOpen(false)}>Apply</button>
            </div>
          </div>
          </div>
          </>
        )}
      </div>
    </>,
    portalRoot
  );
}
function ManufacturingWorksheetFormModal({ title, onClose, onSubmit, orderIdDefault, customerNameDefault }: {
  title: string,
  onClose: () => void,
  onSubmit: (data: any) => void,
  orderIdDefault?: string,
  customerNameDefault?: string
}) {
  const [customerName, setCustomerName] = useState(customerNameDefault || '');
  const [telephone, setTelephone] = useState('');
  const [email, setEmail] = useState('');
  const [estimatedCompletionDate, setEstimatedCompletionDate] = useState('');
  const [garmentDesc, setGarmentDesc] = useState('');
  const [workOrderNumber, setWorkOrderNumber] = useState(orderIdDefault || '');
  const [measurementTakenBy, setMeasurementTakenBy] = useState('');
  const [printName, setPrintName] = useState('');
  const [salesRepresentative, setSalesRepresentative] = useState('');
  const [rushRequired, setRushRequired] = useState(false);
  const [fittingDate, setFittingDate] = useState('');
  const [fit1Notes, setFit1Notes] = useState(''); const [fit2Notes, setFit2Notes] = useState(''); const [fit3Notes, setFit3Notes] = useState('');
  const [customerSignatureFile, setCustomerSignatureFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<{[k:string]: string}>({});

  const emailValid = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
  const phoneValid = (v: string) => /^[+]?[\d\s\-().]{7,}$/.test(v.trim());

  const [upper, setUpper] = useState({
    shoulderAcrossBack: '', neck: '', epaulet: '', bodiceBack: '', acrossBack: '', bustAround: '', lowerBustLine: '', bodiceFront: '', acrossChest: '',
    shortBodice: '', waistAround: '', hips: '', sleeveLength: '', upperArm: '', aroundArm: '', lowerArm: '', wrist: '', jacketLength: '', blouseLength: '', dressLength: ''
  });
  const [lower, setLower] = useState({
    waist: '', hip: '', knee: '', thigh: '', ankle: '', lengthWaistToAnkle: '', lengthWaistToKnee: ''
  });

  const validate = () => {
    const e: {[k:string]: string} = {};
    if (!customerName.trim()) e.customerName = 'Required';
    if (!telephone.trim() || !phoneValid(telephone)) e.telephone = 'Invalid phone';
    if (!email.trim() || !emailValid(email)) e.email = 'Invalid email';
    if (!estimatedCompletionDate.trim()) e.estimatedCompletionDate = 'Required';
    if (!garmentDesc.trim()) e.garmentDesc = 'Required';
    if (!workOrderNumber.trim()) e.workOrderNumber = 'Required';
    if (!measurementTakenBy.trim()) e.measurementTakenBy = 'Required';
    if (!printName.trim()) e.printName = 'Required';
    if (!customerSignatureFile) e.customerSignatureFile = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = () => {
    if (!validate()) return;
    onSubmit({
      customer: { name: customerName, telephone, email },
      estimatedCompletionDate,
      garmentDesc,
      measurements: { upper, lower },
      fitting: { date: fittingDate, notes: { fit1: fit1Notes, fit2: fit2Notes, fit3: fit3Notes } },
      work: { workOrderNumber, measurementTakenBy, printName, salesRepresentative, rushRequired },
      customerSignature: customerSignatureFile ? customerSignatureFile.name : null
    });
  };

  const updateUpper = (k: keyof typeof upper, v: string) => setUpper(prev => ({ ...prev, [k]: v }));
  const updateLower = (k: keyof typeof lower, v: string) => setLower(prev => ({ ...prev, [k]: v }));

  const portalRoot = document.getElementById('portal-root') || document.body;
  return ReactDOM.createPortal(
    <>
      <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', zIndex: 9998 }} />
      <div style={{ position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }}>
        <div style={{ background: '#FFFFFF', borderRadius: 12, boxShadow: '0 20px 40px rgba(0,0,0,0.25)', width: 'min(980px, 92vw)', maxHeight: '92vh', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-primary)' }}>{title}</div>
          <button className="btn btn-ghost btn-sm" onClick={onClose}>Close</button>
        </div>
        <div style={{ padding: 20, overflowY: 'auto', display: 'grid', gap: 16 }}>
          <div style={titleS}>Customer Information</div>
          <div style={grid2S}>
            <div>
              <input value={customerName} onChange={e => setCustomerName(e.target.value)} placeholder="Customer Name" style={inputS} />
              {errors.customerName && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.customerName}</div>}
            </div>
            <div>
              <input value={telephone} onChange={e => setTelephone(e.target.value)} placeholder="Telephone" style={inputS} />
              {errors.telephone && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.telephone}</div>}
            </div>
            <div>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" style={inputS} />
              {errors.email && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.email}</div>}
            </div>
            <div>
              <input type="date" value={estimatedCompletionDate} onChange={e => setEstimatedCompletionDate(e.target.value)} placeholder="Estimated Completion Date" style={inputS} />
              {errors.estimatedCompletionDate && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.estimatedCompletionDate}</div>}
            </div>
          </div>

          <div style={titleS}>Garment Details</div>
          <textarea value={garmentDesc} onChange={e => setGarmentDesc(e.target.value)} placeholder="Garment Quantity & Description" rows={3} className="form-textarea" />
          {errors.garmentDesc && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.garmentDesc}</div>}

          <div style={titleS}>Measurement Details — Shirt / Blouse / Jacket</div>
          <div style={grid3S}>
            {[
              ['shoulderAcrossBack','Shoulder Across Back'],['neck','Neck'],['epaulet','Epaulet'],
              ['bodiceBack','Bodice Back'],['acrossBack','Across Back'],['bustAround','Bust Around'],
              ['lowerBustLine','Lower Bust Line'],['bodiceFront','Bodice Front'],['acrossChest','Across Chest'],
              ['shortBodice','Short Bodice'],['waistAround','Waist Around'],['hips','Hips'],
              ['sleeveLength','Sleeve Length'],['upperArm','Upper Arm'],['aroundArm','Around Arm'],
              ['lowerArm','Lower Arm'],['wrist','Wrist'],['jacketLength','Jacket Length'],
              ['blouseLength','Blouse Length'],['dressLength','Dress Length']
            ].map(([k,label]) => (
              <input key={k} type="number" value={(upper as any)[k]} onChange={e => updateUpper(k as any, e.target.value)} placeholder={label as string} style={inputS} />
            ))}
          </div>

          <div style={titleS}>Measurement Details — Pant / Skirt</div>
          <div style={grid3S}>
            {[
              ['waist','Waist'],['hip','Hip'],['knee','Knee'],
              ['thigh','Thigh'],['ankle','Ankle'],['lengthWaistToAnkle','Length Waist to Ankle'],
              ['lengthWaistToKnee','Length Waist to Knee']
            ].map(([k,label]) => (
              <input key={k} type="number" value={(lower as any)[k]} onChange={e => updateLower(k as any, e.target.value)} placeholder={label as string} style={inputS} />
            ))}
          </div>

          <div style={titleS}>Fitting Notes</div>
          <div style={grid2S}>
            <input type="date" value={fittingDate} onChange={e => setFittingDate(e.target.value)} placeholder="Date" style={inputS} />
            <textarea rows={2} value={fit1Notes} onChange={e => setFit1Notes(e.target.value)} placeholder="1st Fitting Notes" className="form-textarea" />
            <textarea rows={2} value={fit2Notes} onChange={e => setFit2Notes(e.target.value)} placeholder="2nd Fitting Notes" className="form-textarea" />
            <textarea rows={2} value={fit3Notes} onChange={e => setFit3Notes(e.target.value)} placeholder="3rd Fitting Notes" className="form-textarea" />
          </div>

          <div style={titleS}>Work & Confirmation</div>
          <div style={grid2S}>
            <div>
              <input value={workOrderNumber} onChange={e => setWorkOrderNumber(e.target.value)} placeholder="Work Order / Transaction Number" style={inputS} />
              {errors.workOrderNumber && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.workOrderNumber}</div>}
            </div>
            <div>
              <input value={measurementTakenBy} onChange={e => setMeasurementTakenBy(e.target.value)} placeholder="Measurement Taken By" style={inputS} />
              {errors.measurementTakenBy && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.measurementTakenBy}</div>}
            </div>
            <div>
              <input value={printName} onChange={e => setPrintName(e.target.value)} placeholder="Print Name" style={inputS} />
              {errors.printName && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.printName}</div>}
            </div>
            <input value={salesRepresentative} onChange={e => setSalesRepresentative(e.target.value)} placeholder="Sales Representative" style={inputS} />
            <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input type="checkbox" checked={rushRequired} onChange={e => setRushRequired(e.target.checked)} /> Rush Required
            </label>
          </div>

          <div style={titleS}>Customer Signature</div>
          <div>
            <input type="file" onChange={e => setCustomerSignatureFile(e.target.files ? e.target.files[0] : null)} />
            {errors.customerSignatureFile && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.customerSignatureFile}</div>}
          </div>
        </div>
        <div style={{ padding: '12px 20px', borderTop: '1px solid #E2E8F0', display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
          <button className="btn btn-secondary btn-sm" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary btn-sm" onClick={submit}>Submit</button>
        </div>
      </div>
      </div>
    </>,
    portalRoot
  );
}

function OrderCard({ order }: { order: any }) {
  const navigate = useNavigate();
  const initialProducts = getProductsExpanded(order.type, order.id, order.date, order.assignedCsr);
  const [products, setProducts] = useState<any[]>(initialProducts);
  const [selected, setSelected] = useState<number>(0);
  const [collapsed, setCollapsed] = useState<boolean>(true);
  const [addOnOpen, setAddOnOpen] = useState<boolean>(false);
  const [notesOpen, setNotesOpen] = useState<boolean>(false);
  const [detailOpen, setDetailOpen] = useState<boolean>(false);
  const [expandedIdx, setExpandedIdx] = useState<Record<number, boolean>>({});
  const [alterationModalOpen, setAlterationModalOpen] = useState<boolean>(false);
  const [embroideryModalOpen, setEmbroideryModalOpen] = useState<boolean>(false);
  const [manufacturingModalOpen, setManufacturingModalOpen] = useState<boolean>(false);
  const [viewEmbroideryOpen, setViewEmbroideryOpen] = useState<boolean>(false);
  const [standardSizeOpen, setStandardSizeOpen] = useState<boolean>(false);
  const [standardSize, setStandardSize] = useState<string>('M');
  const [addProductOpen, setAddProductOpen] = useState<boolean>(false);
  const [embEditMode, setEmbEditMode] = useState<boolean>(false);
  const [embForm, setEmbForm] = useState<any>(null);
  const imageUploadRef = React.useRef<HTMLInputElement | null>(null);
  const [newProductName, setNewProductName] = useState<string>('');
  const [newProductQty, setNewProductQty] = useState<number>(1);
  const [newProductTag, setNewProductTag] = useState<string>('Standard');
  const [newProductSize, setNewProductSize] = useState<string>('L');
  const [newProductColor, setNewProductColor] = useState<string>('Navy');
  const [serviceDrawerCtx, setServiceDrawerCtx] = useState<{ open: boolean; productIndex: number | null; serviceType: 'text_embroidery' | 'image_embroidery' | 'alteration' | 'manufacturing' | null; serviceId?: string | null }>({ open: false, productIndex: null, serviceType: null, serviceId: null });

  const csrUsers = React.useMemo(
    () => Array.from(new Set(orders.map(o => o.assignedCsr).filter((n: string) => n && n !== '—'))),
    []
  );

  const [priceOpenIdx, setPriceOpenIdx] = useState<number | null>(null);

  const proceed = () => {
    setProducts(prev => {
      const next = [...prev];
      const steps = getStepsForProduct(next[selected]);
      next[selected] = { ...next[selected], progressIndex: Math.min((next[selected].progressIndex || 0) + 1, steps.length - 1) };
      return next;
    });
  };

  const recomputePricing = (p: any) => {
    const emb = (p.textEmbroideryEntries || []).reduce((a: number, e: any) => a + (e.charge || 0), 0) + (p.imageEmbroideryEntries || []).reduce((a: number, e: any) => a + (e.charge || 0), 0);
    const addOns = (p.alterationEntries || []).reduce((a: number, e: any) => a + (e.charge || 0), 0) + (p.manufacturingEntries || []).reduce((a: number, e: any) => a + (e.charge || 0), 0);
    const base = p.pricing?.base || 0;
    const customization = p.pricing?.customization || 0;
    const extra = p.pricing?.extra || 0;
    const total = base + customization + emb + addOns + extra;
    return { ...p, pricing: { ...p.pricing, embroidery: emb, addOns, total } };
  };

  React.useEffect(() => {
    if (!detailOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setDetailOpen(false); };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow || '';
    };
  }, [detailOpen]);

  React.useEffect(() => {
    const anyModalOpen = alterationModalOpen || embroideryModalOpen || manufacturingModalOpen;
    if (!anyModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') {
      if (alterationModalOpen) setAlterationModalOpen(false);
      if (embroideryModalOpen) setEmbroideryModalOpen(false);
      if (manufacturingModalOpen) setManufacturingModalOpen(false);
    }}; 
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow || '';
    };
  }, [alterationModalOpen, embroideryModalOpen, manufacturingModalOpen]);

  React.useEffect(() => {
    if (!addProductOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setAddProductOpen(false); };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow || '';
    };
  }, [addProductOpen]);

  const toggleAddon = (idx?: number) => {
    if (typeof idx === 'number') setSelected(idx);
    setAddOnOpen(true);
  };
  const applyAddons = (addons: any) => {
    setProducts(prev => {
      const next = [...prev];
      const p = { ...next[selected] };
      p.pricing.addOns = addons.totalAddOn;
      p.pricing.total =
        p.pricing.base +
        p.pricing.customization +
        p.pricing.embroidery +
        p.pricing.addOns +
        (p.pricing.extra || 0);
      next[selected] = p;
      return next;
    });
    setAddOnOpen(false);
  };

  return (
    <div className="card" style={{ borderLeft: '4px solid #3B82F6' }}>
      <div className="card-header" style={{ padding: '16px 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, width: '100%' }}>
          <UserCircle size={22} style={{ color: '#64748B' }} />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div
                style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', cursor: 'pointer' }}
                onClick={() => navigate(`/csr-agent/client/${encodeURIComponent(order.customerName)}`)}
              >
                {order.customerName}
              </div>
              <span style={{
                fontSize: '0.72rem', fontWeight: 700, padding: '4px 8px', borderRadius: 999,
                background: order.type === 'Try Before Buy' ? 'rgba(139,92,246,0.12)' :
                            order.type === 'Customized' ? 'rgba(245,158,11,0.12)' :
                            order.type === 'Bulk' ? 'rgba(34,197,94,0.12)' : 'rgba(59,130,246,0.12)',
                color: order.type === 'Try Before Buy' ? '#8B5CF6' :
                       order.type === 'Customized' ? '#F59E0B' :
                       order.type === 'Bulk' ? '#22C55E' : '#3B82F6',
                border: '1px solid #E2E8F0'
              }}>{order.type}</span>
            </div>
            <div style={{ fontSize: '0.78rem', color: '#64748B' }}>{order.id}</div>
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#0F172A' }}>
              <Box size={16} style={{ color: '#64748B' }} /> <span style={{ fontWeight: 600 }}>Items:</span> <span> {products.length}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#0F172A' }}>
              <Calendar size={16} style={{ color: '#64748B' }} /> <span style={{ fontWeight: 600 }}>{order.date}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <button className="btn-icon" title={collapsed ? 'Expand' : 'Collapse'} onClick={() => setCollapsed(v => !v)}>
                {collapsed ? <ChevronRight size={16} /> : <ChevronDown size={16} />}
              </button>
              <button className="btn-icon" title="View" onClick={() => setDetailOpen(true)}><Eye size={16} /></button>
              <button className="btn-icon" title="Invoice" onClick={() => window.alert(`Downloading invoice for ${products[selected].name}`)}><FileText size={16} /></button>
              <button className="btn-icon" title="Proceed" onClick={proceed}><ArrowRight size={16} /></button>
            </div>
          </div>
        </div>
      </div>

      {!collapsed && (
      <div className="card-body" style={{ padding: 0 }}>
        <div style={{ padding: 16, borderTop: '1px solid var(--border-light)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#64748B', fontWeight: 600, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
              <Box size={16} /> PRODUCTS
            </div>
            <button className="btn btn-primary btn-sm" onClick={() => setAddProductOpen(true)}>Add Product</button>
          </div>
          <div style={{ display: 'grid', gap: 12, marginTop: 12 }}>
            {products.map((p, idx) => {
              const isActive = idx === selected;
              const totalPerProduct = ((p.pricing.base || 0) + (p.pricing.customization || 0) + (p.pricing.embroidery || 0) + (p.pricing.addOns || 0) + (p.pricing.extra || 0)) * (p.qty || 1);
              const fmt = (n?: number) => typeof n === 'number' ? `$${n.toFixed(2)}` : '—';
              const services: Array<{ id: string; kind: string; label: string; placement?: string; charges?: string }> = [];
              const textEntries = (p as any).textEmbroideryEntries || [];
              const imageEntries = (p as any).imageEmbroideryEntries || [];
              const alterationEntries = (p as any).alterationEntries || [];
              const manufacturingEntries = (p as any).manufacturingEntries || [];
              textEntries.forEach((e: any) => services.push({ id: e.id, kind: 'text_embroidery', label: 'Text Embroidery', placement: e.placement || '—', charges: fmt(e.charge) }));
              imageEntries.forEach((e: any) => services.push({ id: e.id, kind: 'image_embroidery', label: 'Image Embroidery', placement: e.placement || '—', charges: fmt(e.charge) }));
              alterationEntries.forEach((e: any) => services.push({ id: e.id, kind: 'alteration', label: 'Alteration', placement: e.alterationType || '—', charges: fmt(e.charge) }));
              manufacturingEntries.forEach((e: any) => services.push({ id: e.id, kind: 'manufacturing', label: 'Manufacturing', placement: e.manufacturingType || '—', charges: fmt(e.charge) }));
              const steps = getStepsForProduct(p);
              const activeIdx = p.progressIndex;
              const expanded = !!expandedIdx[idx];
              const toggleExpanded = (e: React.MouseEvent) => {
                e.stopPropagation();
                setExpandedIdx(prev => ({ ...prev, [idx]: !expanded }));
              };
              return (
                <div
                  key={idx}
                  style={{
                    background: '#FFFFFF',
                    border: `1px solid ${isActive ? '#3B82F6' : '#E2E8F0'}`,
                    borderRadius: 12,
                    padding: 12
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'stretch', gap: 12, overflowX: 'auto' }} onClick={() => setSelected(idx)}>
                    <div style={{ flex: '0 0 auto', width: 96 }}>
                      {p.imageUrl ? (
                        <img src={p.imageUrl} alt={p.name} style={{ width: 96, height: 96, borderRadius: 12, objectFit: 'cover', border: '1px solid #E2E8F0' }} />
                      ) : (
                        <div style={{ width: 96, height: 96, borderRadius: 12, border: '1px dashed #E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94A3B8' }}>No Image</div>
                      )}
                    </div>
                    <div style={{ flex: '1 1 auto', minWidth: 520 }}>
                      <div style={{ display: 'grid', gridTemplateColumns: '2fr repeat(3, 1fr)', gap: 12, alignItems: 'center' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <button className="btn-icon" title={expanded ? 'Collapse' : 'Expand'} onClick={toggleExpanded}>
                              {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                            </button>
                            <div style={{ fontWeight: 800, color: 'var(--text-primary)' }}>{p.name}</div>
                          </div>
                          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 4 }}>
                            {p.tags.map((t: string, i: number) => (
                              <span key={i} style={{ fontSize: '0.72rem', padding: '4px 8px', borderRadius: 999, background: tagBg(t), color: tagFg(t), border: '1px solid #E2E8F0', fontWeight: 700 }}>{t}</span>
                            ))}
                          </div>
                        </div>
                        <div style={{ minWidth: 170 }}>
                          <div style={{ color: '#64748B', fontSize: '0.78rem' }}>Price</div>
                          <div style={{ display: 'grid', gap: 4 }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                              <span style={{ color: '#64748B', fontSize: '0.75rem' }}>Base</span>
                              <span style={{ fontWeight: 700 }}>${(p.pricing.base || 0).toFixed(2)}</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                              <span style={{ color: '#64748B', fontSize: '0.75rem' }}>Total</span>
                              <span style={{ fontWeight: 800, color: '#0F172A' }}>${(p.pricing.total || 0).toFixed(2)}</span>
                            </div>
                          </div>
                        </div>
                        <div><div style={{ color: '#64748B', fontSize: '0.78rem' }}>Quantity</div><div style={{ fontWeight: 700 }}>x{p.qty}</div></div>
                        <div><div style={{ color: '#64748B', fontSize: '0.78rem' }}>Delivery Date</div><div style={{ fontWeight: 700 }}>{p.deliveryDate || '—'}</div></div>
                      </div>
                      {expanded && (
                        <>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginTop: 8 }}>
                            <div><div style={{ color: '#64748B', fontSize: '0.78rem' }}>Size</div><div style={{ fontWeight: 700 }}>{p.customization?.size || '—'}</div></div>
                            <div><div style={{ color: '#64748B', fontSize: '0.78rem' }}>Color</div><div style={{ fontWeight: 700 }}>{p.customization?.color || '—'}</div></div>
                            <div><div style={{ color: '#64748B', fontSize: '0.78rem' }}>Appointment Date</div><div style={{ fontWeight: 700 }}>{p.appointmentDate || '—'}</div></div>
                          </div>
                          <div style={{ marginTop: 12, borderTop: '1px solid #E2E8F0', paddingTop: 10, display: 'grid', gap: 8 }}>
                            {services.length > 0 ? services.map((s, i) => (
                              <div key={`${s.kind}-${i}`} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr auto', alignItems: 'center', gap: 10 }}>
                                <div style={{ fontWeight: 600 }}>{s.label}</div>
                                <div style={{ color: '#0F172A' }}>{s.placement || '—'}</div>
                                <div style={{ fontWeight: 700 }}>{s.charges || '—'}</div>
                                <button
                                  className="btn btn-ghost btn-sm"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelected(idx);
                                setServiceDrawerCtx({ open: true, productIndex: idx, serviceType: s.kind as any, serviceId: s.id });
                                  }}
                                >
                                  Edit
                                </button>
                              </div>
                            )) : (
                              <div style={{ color: '#64748B', fontSize: '0.85rem' }}>No services added.</div>
                            )}
                            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                              <button className="btn btn-secondary btn-sm" onClick={(e) => { e.stopPropagation(); toggleAddon(idx); }}>+ Add-On</button>
                            </div>
                          </div>
                          <div style={{ marginTop: 12, display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 12, borderTop: '1px solid #E2E8F0', paddingTop: 10 }}>
                            <div style={{ fontWeight: 700 }}>Total: ${totalPerProduct.toFixed(2)}</div>
                          </div>
                          <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                            {steps.map((s, i) => {
                              const done = i < activeIdx;
                              const active = i === activeIdx;
                              const color = done ? '#22C55E' : active ? '#3B82F6' : '#94A3B8';
                              const dotBg = done ? '#22C55E' : active ? '#3B82F6' : '#E2E8F0';
                              return (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, color, fontWeight: active ? 700 : 600, fontSize: '0.78rem' }}>
                                    <span style={{ width: 14, height: 14, borderRadius: 14, background: dotBg, display: 'inline-block' }} />
                                    {s}
                                  </div>
                                  {i < steps.length - 1 && <div style={{ width: 24, height: 2, background: done ? '#22C55E' : '#E2E8F0' }} />}
                                </div>
                              );
                            })}
                          </div>
                          <div style={{ marginTop: 10, display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                            <button className="btn btn-secondary btn-sm" onClick={(e) => { e.stopPropagation(); setNotesOpen(true); }}>Note</button>
                            <button
                              className="btn btn-primary btn-sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                setProducts(prev => {
                                  const next = [...prev];
                                  next[idx] = { ...next[idx], progressIndex: Math.min((next[idx].progressIndex || 0) + 1, steps.length - 1) };
                                  return next;
                                });
                              }}
                            >
                              Proceed
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
      )}

      

      <DetailDrawer isOpen={detailOpen} onClose={() => setDetailOpen(false)} title="Order Details">
        <div style={{ display: 'grid', gap: 16 }}>
          {(() => {
            const fulfillment = (order as any)?.fulfillment ||
              (products.some((p: any) => p?.tags?.includes('Mailboat')) ? 'Mailboat Delivery'
               : products.some((p: any) => p?.deliveryDate || p?.deliveryType) ? 'Delivery'
               : 'In-Store Pick-Up');
            return (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-primary)' }}>{order.id}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <StatusBadge status={order.status} />
                  <FulfillmentTag type={fulfillment} size="md" />
                </div>
              </div>
            );
          })()}
          <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 12, padding: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
              <div><div style={{ color: '#64748B', fontSize: '0.78rem' }}>Order ID</div><div style={{ fontWeight: 700 }}>{order.id}</div></div>
              <div><div style={{ color: '#64748B', fontSize: '0.78rem' }}>Customer</div><div style={{ fontWeight: 700 }}>{order.customerName}</div></div>
              <div><div style={{ color: '#64748B', fontSize: '0.78rem' }}>Order Type</div><div style={{ fontWeight: 700 }}>{order.type}</div></div>
              <div><div style={{ color: '#64748B', fontSize: '0.78rem' }}>Status</div><div style={{ fontWeight: 700 }}>{order.status}</div></div>
              <div><div style={{ color: '#64748B', fontSize: '0.78rem' }}>Assigned CSR</div><div style={{ fontWeight: 700 }}>{order.assignedCsr}</div></div>
              <div><div style={{ color: '#64748B', fontSize: '0.78rem' }}>Payment</div><div style={{ fontWeight: 700 }}>{order.paymentStatus}</div></div>
              <div><div style={{ color: '#64748B', fontSize: '0.78rem' }}>Placed</div><div style={{ fontWeight: 700 }}>{order.date}</div></div>
              <div>
                <div style={{ color: '#64748B', fontSize: '0.78rem' }}>Total</div>
                <div style={{ fontWeight: 800 }}>{products.reduce((acc, p) => acc + (p.pricing.total || 0) * (p.qty || 1), 0).toFixed(2)}</div>
              </div>
            </div>
          </div>

          <div style={{ fontWeight: 700, color: '#0F172A' }}>Products</div>
          <div style={{ display: 'grid', gap: 10 }}>
            {products.map((p, idx) => {
              const expanded = !!expandedIdx[idx];
              const toggle = () => setExpandedIdx(prev => ({ ...prev, [idx]: !expanded }));
              const totalPerProduct = ((p.pricing.total || 0) * (p.qty || 1)).toFixed(2);
              return (
                <div key={idx} style={{ border: '1px solid #E2E8F0', borderRadius: 12, overflow: 'hidden' }}>
                  <div style={{ width: '100%', background: '#FFFFFF', padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
                    <button onClick={toggle} style={{ textAlign: 'left', display: 'flex', alignItems: 'center', gap: 10, background: 'transparent' }}>
                      {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                      <span style={{ fontWeight: 700 }}>{p.name}</span>
                      <span style={{ marginLeft: 'auto', color: '#64748B', fontSize: '0.85rem' }}>Qty: {p.qty}</span>
                      <span style={{ color: '#0F172A', fontWeight: 700 }}>${totalPerProduct}</span>
                    </button>
                    {/* removed Assign CSR button */}
                  </div>
                  {expanded && (
                    <div style={{ background: '#FAFAFA', padding: 14, display: 'grid', gap: 10 }}>
                      {p.imageUrl && (
                        <div>
                          <img
                            src={p.imageUrl}
                            alt={p.name}
                            style={{ width: 120, height: 120, borderRadius: 12, objectFit: 'cover', border: '1px solid #E2E8F0' }}
                          />
                        </div>
                      )}
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 8 }}>
                        <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 10, padding: '8px 10px' }}>
                          <div style={{ color: '#64748B', fontSize: '0.75rem' }}>Base Price</div>
                          <div style={{ fontWeight: 700 }}>${(p.pricing.base || 0).toFixed(2)}</div>
                        </div>
                        <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 10, padding: '8px 10px' }}>
                          <div style={{ color: '#64748B', fontSize: '0.75rem' }}>Customization</div>
                          <div style={{ fontWeight: 700 }}>${(p.pricing.customization || 0).toFixed(2)}</div>
                        </div>
                        <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 10, padding: '8px 10px' }}>
                          <div style={{ color: '#64748B', fontSize: '0.75rem' }}>Embroidery</div>
                          <div style={{ fontWeight: 700 }}>${(p.pricing.embroidery || 0).toFixed(2)}</div>
                        </div>
                        <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 10, padding: '8px 10px' }}>
                          <div style={{ color: '#64748B', fontSize: '0.75rem' }}>Add-ons</div>
                          <div style={{ fontWeight: 700 }}>${(p.pricing.addOns || 0).toFixed(2)}</div>
                        </div>
                      </div>

                      <div style={{ fontWeight: 700, color: '#0F172A' }}>Customization Details</div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8 }}>
                        <div><div style={{ color: '#64748B', fontSize: '0.78rem' }}>Size</div><div style={{ fontWeight: 700 }}>{p.customization?.size || '—'}</div></div>
                        <div><div style={{ color: '#64748B', fontSize: '0.78rem' }}>Color</div><div style={{ fontWeight: 700 }}>{p.customization?.color || '—'}</div></div>
                        <div><div style={{ color: '#64748B', fontSize: '0.78rem' }}>Fabric</div><div style={{ fontWeight: 700 }}>{p.customization?.fabricType || '—'}</div></div>
                      </div>
                      {(() => {
                        const steps = getStepsForProduct(p);
                        const stage = steps[p.progressIndex] || '—';
                        return (
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8, background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 10, padding: '10px' }}>
                            <div><div style={{ color: '#64748B', fontSize: '0.78rem' }}>Appointment Date</div><div style={{ fontWeight: 700 }}>{p.appointmentDate || '—'}</div></div>
                            <div><div style={{ color: '#64748B', fontSize: '0.78rem' }}>Delivery Date</div><div style={{ fontWeight: 700 }}>{p.deliveryDate || '—'}</div></div>
                            <div><div style={{ color: '#64748B', fontSize: '0.78rem' }}>Process Stage</div><div style={{ fontWeight: 800, color: '#3B82F6' }}>{stage}</div></div>
                          </div>
                        );
                      })()}
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: 8 }}>
                        <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 10, padding: '10px' }}>
                          <div style={{ color: '#64748B', fontSize: '0.78rem', marginBottom: 6 }}>Assigned CSR (Product)</div>
                          <select
                            className="form-select"
                            value={p.assignedCsr || order.assignedCsr || '—'}
                            onChange={(e) => {
                              const val = e.target.value;
                              setProducts(prev => {
                                const next = [...prev];
                                next[idx] = { ...next[idx], assignedCsr: val };
                                return next;
                              });
                            }}
                          >
                            {[order.assignedCsr, ...csrUsers, '—'].filter((v, i, arr) => v && arr.indexOf(v) === i).map((v, i) => (
                              <option key={i} value={v}>{v}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8, background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 10, padding: '10px' }}>
                        <div><div style={{ color: '#64748B', fontSize: '0.78rem' }}>Order Type</div><div style={{ fontWeight: 700 }}>{order.type}</div></div>
                        <div><div style={{ color: '#64748B', fontSize: '0.78rem' }}>Assigned CSR</div><div style={{ fontWeight: 700 }}>{order.assignedCsr || '—'}</div></div>
                        <div><div style={{ color: '#64748B', fontSize: '0.78rem' }}>Placed</div><div style={{ fontWeight: 700 }}>{order.date}</div></div>
                      </div>

                      {(p.customization?.embroidery?.yes || p.embroiderySlip) && (
                        <div>
                          <div style={{ fontWeight: 700, color: '#0F172A', marginBottom: 6 }}>Embroidery</div>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8 }}>
                            <div><div style={{ color: '#64748B', fontSize: '0.78rem' }}>Type</div><div style={{ fontWeight: 700 }}>{p.embroiderySlip?.embroidery?.types ? p.embroiderySlip.embroidery.types.join(' + ') : (p.customization?.embroidery?.yes ? 'Image' : '—')}</div></div>
                            <div><div style={{ color: '#64748B', fontSize: '0.78rem' }}>Thread Color</div><div style={{ fontWeight: 700 }}>{p.embroiderySlip?.specs?.threadColor || '—'}</div></div>
                            <div><div style={{ color: '#64748B', fontSize: '0.78rem' }}>Placement</div><div style={{ fontWeight: 700 }}>{p.embroiderySlip?.designs?.[0]?.placement || '—'}</div></div>
                          </div>
                        </div>
                      )}

                      {(p.customization?.addons && p.customization.addons.length > 0) && (
                        <div>
                          <div style={{ fontWeight: 700, color: '#0F172A', marginBottom: 6 }}>Add-ons</div>
                          <div style={{ display: 'grid', gap: 6 }}>
                            {p.customization.addons.map((a: any, i: number) => (
                              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 10, padding: '8px 10px' }}>
                                <span style={{ fontWeight: 600 }}>{a.name}</span>
                                <span style={{ color: '#0F172A', fontWeight: 700 }}>${(a.price || 0).toFixed(2)}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ position: 'sticky', bottom: 0, background: '#FFFFFF', borderTop: '1px solid #E2E8F0', paddingTop: 12 }}>
            {(() => {
              const subtotal = products.reduce((acc, p) => acc + (p.pricing.total || 0) * (p.qty || 1), 0);
              const tax = 0;
              const discount = 0;
              const final = subtotal + tax - discount;
              return (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 8 }}>
                  <div><div style={{ color: '#64748B', fontSize: '0.78rem' }}>Subtotal</div><div style={{ fontWeight: 700 }}>${subtotal.toFixed(2)}</div></div>
                  <div><div style={{ color: '#64748B', fontSize: '0.78rem' }}>Tax</div><div style={{ fontWeight: 700 }}>${tax.toFixed(2)}</div></div>
                  <div><div style={{ color: '#64748B', fontSize: '0.78rem' }}>Discount</div><div style={{ fontWeight: 700 }}>${discount.toFixed(2)}</div></div>
                  <div><div style={{ color: '#64748B', fontSize: '0.78rem' }}>Total</div><div style={{ fontWeight: 800 }}>${final.toFixed(2)}</div></div>
                </div>
              );
            })()}
          </div>
        </div>
      </DetailDrawer>

      <ServiceDrawer
        ctx={serviceDrawerCtx}
        products={products}
        setProducts={setProducts}
        onClose={() => setServiceDrawerCtx({ open: false, productIndex: null, serviceType: null, serviceId: null })}
        recomputePricing={recomputePricing}
      />
      <DetailDrawer isOpen={viewEmbroideryOpen} onClose={() => { setViewEmbroideryOpen(false); setEmbEditMode(false); }} title="Embroidery Details">
        {products[selected] && (
          <div style={{ display: 'grid', gap: 12 }}>
            {(() => {
              const p = products[selected];
              const types: string[] =
                (p.embroiderySlip && p.embroiderySlip.embroidery && Array.isArray(p.embroiderySlip.embroidery.types))
                  ? p.embroiderySlip.embroidery.types
                  : (p.customization?.embroidery?.yes ? ['Image Embroidery'] : []);
              const text = p.embroiderySlip?.embroidery?.text || null;
              const image = p.embroiderySlip?.embroidery?.image || null;
              const hasEmb = !!text || !!image || types.length > 0;
              const startEdit = () => {
                const current = {
                  types: [...types],
                  textEnabled: !!text,
                  imageEnabled: !!image || (!text && types.includes('Image Embroidery')),
                  text: {
                    textContent: text?.textContent || 'Adventure Awaits',
                    fontFamily: text?.fontFamily || 'Sans Serif',
                    fontSize: text?.fontSize || 'M',
                    threadColor: text?.threadColor || '#F59E0B',
                    threadType: text?.threadType || 'Poly',
                    placement: text?.placement || 'Front Left',
                    size: text?.size || 'M'
                  },
                  image: {
                    file: image?.file || 'imageemb.png',
                    size: image?.size || { height: 80, width: 80 },
                    placement: image?.placement || 'Front Center',
                    position: image?.position || { x: 0, y: 0 },
                    threadColor: image?.threadColor || '#2563EB'
                  }
                };
                setEmbForm(current);
                setEmbEditMode(true);
              };
              const saveEdit = () => {
                setProducts(prev => {
                  const next = [...prev];
                  const np = { ...next[selected] };
                  const textPayload = embForm.textEnabled ? {
                    textContent: embForm.text.textContent,
                    fontFamily: embForm.text.fontFamily,
                    fontSize: embForm.text.fontSize,
                    threadColor: embForm.text.threadColor,
                    threadType: embForm.text.threadType,
                    placement: embForm.text.placement,
                    size: embForm.text.size
                  } : null;
                  const imagePayload = embForm.imageEnabled ? {
                    file: embForm.image.file,
                    size: embForm.image.size,
                    placement: embForm.image.placement,
                    position: embForm.image.position,
                    threadColor: embForm.image.threadColor
                  } : null;
                  np.embroiderySlip = {
                    ...(np.embroiderySlip || {}),
                    embroidery: {
                      types: [
                        ...(embForm.textEnabled ? ['Text Embroidery'] : []),
                        ...(embForm.imageEnabled ? ['Image Embroidery'] : [])
                      ],
                      text: textPayload,
                      image: imagePayload
                    },
                    specs: {
                      threadColor: embForm.textEnabled ? embForm.text.threadColor : (embForm.image?.threadColor || '#000000')
                    },
                    designs: [{ placement: (embForm.textEnabled ? embForm.text.placement : embForm.image.placement) || 'Front' }]
                  };
                  next[selected] = np;
                  return next;
                });
                setEmbEditMode(false);
              };
              return (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 10, padding: 12, flex: '0 1 auto' }}>
                      <div style={{ color: '#64748B', fontSize: '0.78rem' }}>Types</div>
                      <div style={{ fontWeight: 700 }}>{types.length > 0 ? types.join(' + ') : 'No embroidery recorded'}</div>
                    </div>
                    {hasEmb && !embEditMode && (
                      <button className="btn btn-primary btn-sm" onClick={startEdit}>Edit Embroidery</button>
                    )}
                    {!hasEmb && !embEditMode && (
                      <button className="btn btn-secondary btn-sm" onClick={startEdit}>Add Embroidery</button>
                    )}
                  </div>

                  {!embEditMode && (
                    <>
                      {text && (
                        <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 10, padding: 12, display: 'grid', gap: 8 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <img src={textEmbImg} alt="Text Embroidery" style={{ width: 120, height: 80, objectFit: 'cover', borderRadius: 8, border: '1px solid #E2E8F0' }} />
                            <div style={{ fontWeight: 700, color: '#0F172A' }}>Text Embroidery</div>
                          </div>
                          <div><span style={{ color: '#64748B' }}>Text: </span><span style={{ fontWeight: 700 }}>{text.textContent || '—'}</span></div>
                          <div><span style={{ color: '#64748B' }}>Font: </span><span style={{ fontWeight: 700 }}>{text.fontFamily || '—'}</span></div>
                          <div><span style={{ color: '#64748B' }}>Size: </span><span style={{ fontWeight: 700 }}>{text.fontSize || '—'}</span></div>
                          <div><span style={{ color: '#64748B' }}>Thread Color: </span><span style={{ fontWeight: 700 }}>{text.threadColor || '—'}</span></div>
                          <div><span style={{ color: '#64748B' }}>Thread Type: </span><span style={{ fontWeight: 700 }}>{text.threadType || '—'}</span></div>
                          <div><span style={{ color: '#64748B' }}>Placement: </span><span style={{ fontWeight: 700 }}>{text.placement || '—'}</span></div>
                        </div>
                      )}
                      {image && (
                        <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 10, padding: 12, display: 'grid', gap: 8 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <div style={{ position: 'relative', width: 160, height: 110 }}>
                              <img src={imageEmbImg} alt="Image Embroidery" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 8, border: '1px solid #E2E8F0' }} />
                              <button
                                className="btn btn-ghost btn-sm"
                                style={{ position: 'absolute', top: 6, right: 6, padding: '2px 8px', background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 8, fontSize: 12, lineHeight: 1 }}
                                onClick={startEdit}
                              >
                                Edit
                              </button>
                            </div>
                            <div style={{ fontWeight: 700, color: '#0F172A' }}>Image Embroidery</div>
                          </div>
                          <div><span style={{ color: '#64748B' }}>File: </span><span style={{ fontWeight: 700 }}>{image.file || '—'}</span></div>
                          <div><span style={{ color: '#64748B' }}>Size: </span><span style={{ fontWeight: 700 }}>{(image.size?.height || '—') + ' x ' + (image.size?.width || '—')}</span></div>
                          <div><span style={{ color: '#64748B' }}>Placement: </span><span style={{ fontWeight: 700 }}>{image.placement || '—'}</span></div>
                          <div><span style={{ color: '#64748B' }}>Position: </span><span style={{ fontWeight: 700 }}>{(image.position?.x ?? '—') + ', ' + (image.position?.y ?? '—')}</span></div>
                          {image.threadColor && <div><span style={{ color: '#64748B' }}>Thread Color: </span><span style={{ fontWeight: 700 }}>{image.threadColor}</span></div>}
                        </div>
                      )}
                      {!text && !image && (
                        <div style={{ background: '#FFF7ED', border: '1px solid #FED7AA', color: '#9A3412', borderRadius: 10, padding: 12 }}>
                          No embroidery added yet.
                        </div>
                      )}
                    </>
                  )}

                  {embEditMode && (
                    <div style={{ display: 'grid', gap: 12 }}>
                      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#F1F5F9', padding: '6px 10px', borderRadius: 8 }}>
                          <input
                            type="checkbox"
                            checked={embForm.textEnabled}
                            onChange={e => setEmbForm((f: any) => ({ ...f, textEnabled: e.target.checked }))}
                          />
                          Text Embroidery
                        </label>
                        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#F1F5F9', padding: '6px 10px', borderRadius: 8 }}>
                          <input
                            type="checkbox"
                            checked={embForm.imageEnabled}
                            onChange={e => setEmbForm((f: any) => ({ ...f, imageEnabled: e.target.checked }))}
                          />
                          Image Embroidery
                        </label>
                      </div>

                      {embForm.textEnabled && (
                        <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 10, padding: 12, display: 'grid', gap: 8 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <img src={textEmbImg} alt="Text Embroidery" style={{ width: 120, height: 80, objectFit: 'cover', borderRadius: 8, border: '1px solid #E2E8F0' }} />
                            <div style={{ fontWeight: 700, color: '#0F172A' }}>Text Embroidery</div>
                          </div>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: 8 }}>
                            <input className="form-input" value={embForm.text.textContent} onChange={e => setEmbForm((f: any) => ({ ...f, text: { ...f.text, textContent: e.target.value } }))} placeholder="Text" />
                            <input className="form-input" value={embForm.text.fontFamily} onChange={e => setEmbForm((f: any) => ({ ...f, text: { ...f.text, fontFamily: e.target.value } }))} placeholder="Font family" />
                            <select className="form-select" value={embForm.text.fontSize} onChange={e => setEmbForm((f: any) => ({ ...f, text: { ...f.text, fontSize: e.target.value } }))}>
                              {['S','M','L','XL'].map(s => <option key={s}>{s}</option>)}
                            </select>
                            <input className="form-input" value={embForm.text.threadColor} onChange={e => setEmbForm((f: any) => ({ ...f, text: { ...f.text, threadColor: e.target.value } }))} placeholder="Thread color (e.g. #2563EB)" />
                            <input className="form-input" value={embForm.text.threadType} onChange={e => setEmbForm((f: any) => ({ ...f, text: { ...f.text, threadType: e.target.value } }))} placeholder="Thread type" />
                            <input className="form-input" value={embForm.text.placement} onChange={e => setEmbForm((f: any) => ({ ...f, text: { ...f.text, placement: e.target.value } }))} placeholder="Placement" />
                          </div>
                        </div>
                      )}

                      {embForm.imageEnabled && (
                        <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 10, padding: 12, display: 'grid', gap: 8 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <div className="image-edit-wrap" style={{ width: 160, height: 110 }}>
                              {embForm.image?.previewUrl || imageEmbImg ? (
                                <>
                                  <img
                                    src={embForm.image?.previewUrl || imageEmbImg}
                                    alt="Image Embroidery"
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 8, border: '1px solid #E2E8F0' }}
                                  />
                                  <div className="image-edit-overlay" />
                                  <button
                                    type="button"
                                    className="image-edit-icon"
                                    onClick={() => imageUploadRef.current?.click()}
                                    aria-label="Replace image"
                                  >
                                    <Pencil size={16} />
                                  </button>
                                  <input
                                    ref={imageUploadRef}
                                    type="file"
                                    accept="image/*"
                                    style={{ display: 'none' }}
                                    onChange={(e) => {
                                      const file = e.target.files && e.target.files[0];
                                      if (!file) return;
                                      const url = URL.createObjectURL(file);
                                      setEmbForm((f: any) => ({
                                        ...f,
                                        image: {
                                          ...f.image,
                                          file: file.name,
                                          previewUrl: url
                                        }
                                      }));
                                    }}
                                  />
                                </>
                              ) : (
                                <button
                                  type="button"
                                  className="image-upload-placeholder"
                                  onClick={() => imageUploadRef.current?.click()}
                                  style={{ width: '100%', height: '100%' }}
                                >
                                  <Upload size={18} />
                                </button>
                              )}
                            </div>
                            <div style={{ fontWeight: 700, color: '#0F172A' }}>Image Embroidery</div>
                          </div>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: 8 }}>
                            <input className="form-input" value={embForm.image.file} onChange={e => setEmbForm((f: any) => ({ ...f, image: { ...f.image, file: e.target.value } }))} placeholder="File name" />
                            <input className="form-input" type="number" value={embForm.image.size.height} onChange={e => setEmbForm((f: any) => ({ ...f, image: { ...f.image, size: { ...f.image.size, height: Number(e.target.value) } } }))} placeholder="Height" />
                            <input className="form-input" type="number" value={embForm.image.size.width} onChange={e => setEmbForm((f: any) => ({ ...f, image: { ...f.image, size: { ...f.image.size, width: Number(e.target.value) } } }))} placeholder="Width" />
                            <input className="form-input" value={embForm.image.placement} onChange={e => setEmbForm((f: any) => ({ ...f, image: { ...f.image, placement: e.target.value } }))} placeholder="Placement" />
                            <input className="form-input" type="number" value={embForm.image.position.x} onChange={e => setEmbForm((f: any) => ({ ...f, image: { ...f.image, position: { ...f.image.position, x: Number(e.target.value) } } }))} placeholder="Pos X" />
                            <input className="form-input" type="number" value={embForm.image.position.y} onChange={e => setEmbForm((f: any) => ({ ...f, image: { ...f.image, position: { ...f.image.position, y: Number(e.target.value) } } }))} placeholder="Pos Y" />
                            <input className="form-input" value={embForm.image.threadColor} onChange={e => setEmbForm((f: any) => ({ ...f, image: { ...f.image, threadColor: e.target.value } }))} placeholder="Thread color (optional)" />
                          </div>
                        </div>
                      )}

                      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                        <button className="btn btn-secondary btn-sm" onClick={() => setEmbEditMode(false)}>Cancel</button>
                        <button className="btn btn-primary btn-sm" onClick={saveEdit}>Save</button>
                      </div>
                    </div>
                  )}
                </>
              );
            })()}
          </div>
        )}
      </DetailDrawer>
      <DetailDrawer isOpen={addProductOpen} onClose={() => setAddProductOpen(false)} title="Add Product">
        <div style={{ display: 'grid', gap: 12 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
            <div>
              <div style={{ color: '#64748B', fontSize: '0.85rem', marginBottom: 6 }}>Product Name</div>
              <input className="form-input" value={newProductName} onChange={e => setNewProductName(e.target.value)} placeholder="e.g. Pants" />
            </div>
            <div>
              <div style={{ color: '#64748B', fontSize: '0.85rem', marginBottom: 6 }}>Quantity</div>
              <input className="form-input" type="number" min={1} value={newProductQty} onChange={e => setNewProductQty(Number(e.target.value))} />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 10 }}>
            <div>
              <div style={{ color: '#64748B', fontSize: '0.85rem', marginBottom: 6 }}>Type</div>
              <select className="form-select" value={newProductTag} onChange={e => setNewProductTag(e.target.value)}>
                <option value="Standard">Standard</option>
                <option value="TryBeforeBuy">TryBeforeBuy</option>
                <option value="Customized">Customized</option>
                <option value="Bulk">Bulk</option>
              </select>
            </div>
            <div>
              <div style={{ color: '#64748B', fontSize: '0.85rem', marginBottom: 6 }}>Size</div>
              <select className="form-select" value={newProductSize} onChange={e => setNewProductSize(e.target.value)}>
                <option value="XS">XS</option>
                <option value="S">S</option>
                <option value="M">M</option>
                <option value="L">L</option>
                <option value="XL">XL</option>
                <option value="XXL">XXL</option>
              </select>
            </div>
            <div>
              <div style={{ color: '#64748B', fontSize: '0.85rem', marginBottom: 6 }}>Color</div>
              <input className="form-input" value={newProductColor} onChange={e => setNewProductColor(e.target.value)} placeholder="e.g. Navy" />
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
            <button className="btn btn-ghost btn-sm" onClick={() => setAddProductOpen(false)}>Cancel</button>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => {
                const includeCustom = newProductTag === 'Customized' || newProductTag === 'TryBeforeBuy';
                const base = 49;
                const customization = includeCustom ? 20 : 0;
                const embroidery = includeCustom ? 12 : 0;
                const total = base + customization + embroidery;
                const np: any = {
                  name: newProductName || 'New Product',
                  qty: Math.max(1, Number(newProductQty) || 1),
                  tags: [newProductTag],
                  imageUrl: `https://via.placeholder.com/80x80.png?text=${encodeURIComponent(newProductName || 'Product')}`,
                  deliveryType: 'Courier',
                  customization: {
                    embroidery: includeCustom ? { yes: true, design: 'Brand Logo' } : { yes: false, design: '' },
                    printing: null,
                    measurementType: 'Standard',
                    fabricType: 'Cotton',
                    color: newProductColor || 'Navy',
                    size: newProductSize || 'L',
                    addons: []
                  },
                  pricing: {
                    base,
                    customization,
                    embroidery,
                    addOns: 0,
                    extra: 0,
                    total
                  },
                  progressIndex: newProductTag === 'TryBeforeBuy' ? 2 : newProductTag === 'Customized' ? 2 : 1,
                  orderId: order.id
                };
                setProducts(prev => [...prev, np]);
                setSelected(products.length);
                setAddProductOpen(false);
                setNewProductName('');
                setNewProductQty(1);
                setNewProductTag('Standard');
                setNewProductSize('L');
                setNewProductColor('Navy');
              }}
            >
              Save
            </button>
          </div>
        </div>
      </DetailDrawer>

      <DetailDrawer isOpen={addOnOpen} onClose={() => setAddOnOpen(false)} title="Add-On">
        <StageAddOnPanel
          productName={products[selected].name}
          steps={getStepsForProduct(products[selected])}
          currentIndex={products[selected].progressIndex}
          onOpenAlterationModal={() => { setAddOnOpen(false); setAlterationModalOpen(true); }}
          onOpenEmbroideryModal={() => { setAddOnOpen(false); setEmbroideryModalOpen(true); }}
          onCloseEmbroideryModal={() => setEmbroideryModalOpen(false)}
          onOpenManufacturingModal={() => { setAddOnOpen(false); setManufacturingModalOpen(true); }}
          onCloseManufacturingModal={() => setManufacturingModalOpen(false)}
          onApply={(payload: any) => {
            setProducts(prev => {
              const next = [...prev];
              const p = { ...next[selected] };
              const key = payload.stage;
              const extras = {
                alteration: payload.alteration || false,
                embroidery: payload.embroidery || false,
                manufacturing: payload.manufacturing || false,
                customRequest: payload.customRequest || false,
                rushProcessing: payload.rushProcessing || false,
                notes: payload.notes || ''
              };
              const stageExtras = { ...(p.stageExtras || {}) };
              stageExtras[key] = extras;
              p.stageExtras = stageExtras;
              next[selected] = p;
              return next;
            });
            setAddOnOpen(false);
          }}
          onClose={() => setAddOnOpen(false)}
        />
      </DetailDrawer>
      {alterationModalOpen && (
        <ManufacturingWorksheetModal
          title="Manufacturing Worksheet – Alterations"
          onClose={() => { setAlterationModalOpen(false); setAddOnOpen(true); }}
          onSubmit={(data: any) => {
            setProducts(prev => {
              const next = [...prev];
              const p = { ...next[selected] };
              p.alterationWorksheet = data;
              next[selected] = p;
              return next;
            });
            setAlterationModalOpen(false);
            setAddOnOpen(true);
          }}
          customerNameDefault={order.customerName}
          csrNameDefault="CSR Agent"
          quantityDefault={products[selected].qty}
          garmentTypeDefault={products[selected].name}
        />
      )}
      {manufacturingModalOpen && (
        <ManufacturingWorksheetFormModal
          title="Manufacturing Worksheet"
          orderIdDefault={order.id}
          customerNameDefault={order.customerName}
          onClose={() => { setManufacturingModalOpen(false); setAddOnOpen(true); }}
          onSubmit={(data: any) => {
            setProducts(prev => {
              const next = [...prev];
              const p = { ...next[selected] };
              p.manufacturingWorksheet = data;
              next[selected] = p;
              return next;
            });
            setManufacturingModalOpen(false);
            setAddOnOpen(true);
          }}
        />
      )}
      {embroideryModalOpen && (
        <EmbroiderySlipModal
          title="Embroidery Slip Form"
          orderIdDefault={order.id}
          customerNameDefault={order.customerName}
          onClose={() => { setEmbroideryModalOpen(false); setAddOnOpen(true); }}
          onSubmit={(data: any) => {
            setProducts(prev => {
              const next = [...prev];
              const p = { ...next[selected] };
              p.embroiderySlip = data;
              const log = { type: 'Embroidery Update', by: 'CSR Agent', at: new Date().toISOString(), summary: data.embroidery?.types ? data.embroidery.types.join(' + ') : 'Updated embroidery' };
              p.orderHistory = Array.isArray((p as any).orderHistory) ? [ ...(p as any).orderHistory, log ] : [log];
              next[selected] = p;
              return next;
            });
            setEmbroideryModalOpen(false);
            setAddOnOpen(true);
          }}
        />
      )}
      <DetailDrawer isOpen={notesOpen} onClose={() => setNotesOpen(false)} title="Order Notes">
        <div style={{ padding: 8 }}>
          <textarea rows={6} placeholder="Write notes..." className="form-textarea" />
          <div style={{ marginTop: 10, display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
            <button className="btn btn-secondary btn-sm" onClick={() => setNotesOpen(false)}>Cancel</button>
            <button className="btn btn-primary btn-sm" onClick={() => setNotesOpen(false)}>Save</button>
          </div>
        </div>
      </DetailDrawer>
      <DetailDrawer isOpen={standardSizeOpen} onClose={() => setStandardSizeOpen(false)} title="Add-On: Change Size">
        <div style={{ display: 'grid', gap: 12 }}>
          <div>
            <div style={{ color: '#64748B', fontSize: '0.85rem', marginBottom: 6 }}>Product</div>
            <div style={{ fontWeight: 700 }}>Pants</div>
          </div>
          <div>
            <div style={{ color: '#64748B', fontSize: '0.85rem', marginBottom: 6 }}>Select Size</div>
            <select className="form-select" value={standardSize} onChange={e => setStandardSize(e.target.value)}>
              <option value="XS">XS</option>
              <option value="S">S</option>
              <option value="M">M</option>
              <option value="L">L</option>
              <option value="XL">XL</option>
              <option value="XXL">XXL</option>
            </select>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 8 }}>
            <button className="btn btn-ghost btn-sm" onClick={() => setStandardSizeOpen(false)}>Cancel</button>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => {
                setProducts(prev => {
                  const next = [...prev];
                  const p = { ...next[selected] };
                  const customization = { ...(p.customization || {}) };
                  customization.size = standardSize;
                  p.customization = customization;
                  next[selected] = p;
                  return next;
                });
                setStandardSizeOpen(false);
              }}
            >
              Save
            </button>
          </div>
        </div>
      </DetailDrawer>
    </div>
  );
}

function StageAddOnPanel({ productName, steps, currentIndex, onApply, onClose, onOpenAlterationModal, onOpenEmbroideryModal, onCloseEmbroideryModal, onOpenManufacturingModal, onCloseManufacturingModal }: { productName: string, steps: string[], currentIndex: number, onApply: (r: any) => void, onClose: () => void, onOpenAlterationModal: () => void, onOpenEmbroideryModal: () => void, onCloseEmbroideryModal: () => void, onOpenManufacturingModal: () => void, onCloseManufacturingModal: () => void }) {
  const [selectedStageIdx, setSelectedStageIdx] = useState<number>(currentIndex);
  const [alteration, setAlteration] = useState<boolean>(false);
  const [embroidery, setEmbroidery] = useState<boolean>(false);
  const [manufacturing, setManufacturing] = useState<boolean>(false);
  const [customRequest, setCustomRequest] = useState<boolean>(false);
  const [rushProcessing, setRushProcessing] = useState<boolean>(false);
  const [notes, setNotes] = useState<string>('');

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{productName}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
        {steps.map((s, i) => {
          const active = i === selectedStageIdx;
          return (
            <button
              key={i}
              onClick={() => setSelectedStageIdx(i)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                padding: '6px 10px',
                borderRadius: 999,
                border: `1px solid ${active ? '#3B82F6' : '#E2E8F0'}`,
                background: active ? 'rgba(59,130,246,0.10)' : '#FFFFFF',
                color: active ? '#0F172A' : '#64748B',
                boxShadow: active ? '0 1px 6px rgba(59,130,246,0.20)' : 'none'
              }}
            >
              <span style={{ width: 12, height: 12, borderRadius: 12, background: active ? '#3B82F6' : '#E2E8F0', display: 'inline-block' }} />
              {s}
            </button>
          );
        })}
      </div>

      <div style={{ display: 'grid', gap: 10 }}>
        <div style={{ fontSize: '0.78rem', fontWeight: 600, color: '#64748B' }}>Options</div>
        <label style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <input
            type="checkbox"
            checked={alteration}
            onChange={e => {
              const v = e.target.checked;
              setAlteration(v);
              if (v) onOpenAlterationModal();
            }}
          /> Alteration
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <input
            type="checkbox"
            checked={embroidery}
            onChange={e => {
              const v = e.target.checked;
              setEmbroidery(v);
              if (v) onOpenEmbroideryModal();
              else onCloseEmbroideryModal();
            }}
          /> Embroidery
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <input
            type="checkbox"
            checked={manufacturing}
            onChange={e => {
              const v = e.target.checked;
              setManufacturing(v);
              if (v) onOpenManufacturingModal();
              else onCloseManufacturingModal();
            }}
          /> Manufacturing
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <input type="checkbox" checked={customRequest} onChange={e => setCustomRequest(e.target.checked)} /> Custom Request
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <input type="checkbox" checked={rushProcessing} onChange={e => setRushProcessing(e.target.checked)} /> Rush Processing
        </label>
      </div>

      <div>
        <div style={{ fontSize: '0.78rem', fontWeight: 600, color: '#64748B', marginBottom: 6 }}>Notes / Remarks</div>
        <textarea
          rows={5}
          placeholder="Add any specific instructions for this stage…"
          value={notes}
          onChange={e => setNotes(e.target.value)}
          className="form-textarea"
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
        <button className="btn btn-secondary btn-sm" onClick={onClose}>Cancel</button>
        <button
          className="btn btn-primary btn-sm"
          onClick={() => onApply({
            stage: steps[selectedStageIdx],
            alteration,
            embroidery,
            manufacturing,
            customRequest,
            rushProcessing,
            notes
          })}
        >
          Save
        </button>
      </div>
    </div>
  );
}

function tagBg(t: string) {
  if (t === 'TryBeforeBuy') return 'rgba(139,92,246,0.10)';
  if (t === 'Customized') return 'rgba(245,158,11,0.10)';
  if (t === 'Logo Printing') return '#FFF7ED';
  if (t === 'Bulk') return 'rgba(34,197,94,0.10)';
  if (t === 'Standard') return '#F1F5F9';
  return 'rgba(59,130,246,0.10)';
}
function tagFg(t: string) {
  if (t === 'TryBeforeBuy') return '#8B5CF6';
  if (t === 'Customized') return '#F59E0B';
  if (t === 'Logo Printing') return '#F59E0B';
  if (t === 'Bulk') return '#22C55E';
  if (t === 'Standard') return '#64748B';
  return '#3B82F6';
}

function getProductsExpanded(type: OrderType, orderId: string, orderDate?: string, assignedCsr?: string) {
  const addDays = (dateStr?: string, days?: number) => {
    if (!dateStr || !days) return null as any;
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    d.setDate(d.getDate() + days);
    return d.toISOString().slice(0,10);
  };
  const base = (name: string, qty: number, tags: string[]) => {
    const isCustom = tags.includes('Customized') || tags.includes('TryBeforeBuy');
    const textEmbCharge = isCustom ? 150 : 0;
    const imageEmbCharge = isCustom ? 200 : 0;
    const alterationCharge = isCustom ? 100 : 0;
    const manufacturingCharge = isCustom ? 250 : 0;
    const textEntries = isCustom ? [{ id: `${orderId}-${name}-TXT-1`, text: 'Company Logo', placement: 'Left Chest', threadColor: 'White', charge: textEmbCharge }] : [];
    const imageEntries = isCustom ? [{ id: `${orderId}-${name}-IMG-1`, placement: 'Back Logo', stitchType: 'Standard', charge: imageEmbCharge }] : [];
    const alterationEntries = isCustom ? [{ id: `${orderId}-${name}-ALT-1`, alterationType: 'Sleeve Tight', description: '', charge: alterationCharge }] : [];
    const manufacturingEntries = isCustom ? [{ id: `${orderId}-${name}-MFG-1`, manufacturingType: 'Standard', notes: '', charge: manufacturingCharge }] : [];
    const embSum = textEntries.reduce((a, b) => a + (b.charge || 0), 0) + imageEntries.reduce((a, b) => a + (b.charge || 0), 0);
    const addOnsSum = alterationEntries.reduce((a, b) => a + (b.charge || 0), 0) + manufacturingEntries.reduce((a, b) => a + (b.charge || 0), 0);
    return {
    name,
    qty,
    tags,
    imageUrl: `https://via.placeholder.com/80x80.png?text=${encodeURIComponent(name)}`,
    deliveryType: 'Courier',
    appointmentDate: (tags.includes('TryBeforeBuy') ? (orderDate || null) : null),
    deliveryDate: (tags.includes('Bulk') ? addDays(orderDate, 7)
                 : tags.includes('Customized') ? addDays(orderDate, 5)
                 : tags.includes('TryBeforeBuy') ? addDays(orderDate, 3)
                 : addDays(orderDate, 3)) || null,
    assignedCsr: assignedCsr || '—',
    // Pre-populate legacy fields
    embroiderySlip: {
      designs: [
        { name: 'Text Embroidery', placement: 'Left Chest' },
        { name: 'Image Embroidery', placement: 'Back Logo' }
      ],
      embroidery: {
        types: ['Text Embroidery', 'Image Embroidery'],
        text: { textContent: '—', fontFamily: 'Arial', fontSize: 16, threadColor: '#000000', threadType: 'Polyester', placement: 'Left Chest', charge: textEmbCharge },
        image: { file: null, size: { height: 0, width: 0 }, placement: 'Back Logo', position: { x: 50, y: 50 }, charge: imageEmbCharge }
      }
    },
    alterationWorksheet: { id: `${orderId}-${name}-ALT`, charge: alterationCharge },
    manufacturingWorksheet: { id: `${orderId}-${name}-MFG`, charge: manufacturingCharge },
    textEmbroideryEntries: textEntries,
    imageEmbroideryEntries: imageEntries,
    alterationEntries,
    manufacturingEntries,
    customization: {
      embroidery: tags.includes('Customized') || tags.includes('TryBeforeBuy') ? { yes: true, design: 'Brand Logo' } : { yes: false, design: '' },
      printing: null,
      measurementType: 'Standard',
      fabricType: tags.includes('Premium') ? 'Premium Cotton' : 'Cotton',
      color: 'Navy',
      size: 'L',
      addons: []
    },
    pricing: {
      base: 49,
      customization: isCustom ? 20 : 0,
        embroidery: embSum,
        addOns: addOnsSum,
      extra: 0,
        total: 49 + (isCustom ? 20 : 0) + embSum + addOnsSum
    },
    progressIndex: tags.includes('TryBeforeBuy') ? 2 : tags.includes('Customized') ? 2 : 1,
    orderId
  };
  };

  if (type === 'Try Before Buy') {
    return [
      base('Pants', 1, ['TryBeforeBuy']),
      base('Formal Shirt', 1, ['Standard'])
    ];
  }
  if (type === 'Customized') {
    return [
      base('Custom T-Shirts', 50, ['Customized'])
    ];
  }
  if (type === 'Bulk') {
    return [
      base('Bulk Order', 200, ['Bulk'])
    ];
  }
  return [
    base('Basic Pack', 1, ['Direct'])
  ];
}

function getStepsForProduct(p: any) {
  if (p.tags.includes('TryBeforeBuy')) {
    return ['New Order','Assigned','Trial Session','Alteration','Manufacturing','Warehouse','Packaging','Dispatch','Delivered'];
  }
  if (p.tags.includes('Standard')) {
    return ['New Order','Assigned','Warehouse','Packaging','Dispatch','Delivered'];
  }
  if (p.tags.includes('Customized')) {
    return ['New Order','Assigned','Design Approval','Embroidery','Manufacturing','QC','Warehouse','Packaging','Dispatch','Delivered'];
  }
  return ['New Order','Assigned','Warehouse','Packaging','Dispatch','Delivered'];
}
function ManufacturingWorksheetModal({ title, onClose, onSubmit, customerNameDefault, csrNameDefault, quantityDefault, garmentTypeDefault }: {
  title: string,
  onClose: () => void,
  onSubmit: (data: any) => void,
  customerNameDefault?: string,
  csrNameDefault?: string,
  quantityDefault?: number,
  garmentTypeDefault?: string
}) {
  const [customerName, setCustomerName] = useState(customerNameDefault || '');
  const [telephone, setTelephone] = useState('');
  const [email, setEmail] = useState('');
  const [estimatedCompletionDate, setEstimatedCompletionDate] = useState('');
  const [garmentType, setGarmentType] = useState(garmentTypeDefault || '');
  const [quantity, setQuantity] = useState<number>(quantityDefault || 1);
  const [description, setDescription] = useState('');
  const [workOrderNumber, setWorkOrderNumber] = useState('');
  const [orderDate, setOrderDate] = useState('');
  const [csrName, setCsrName] = useState(csrNameDefault || '');
  const [estimatedPickupDate, setEstimatedPickupDate] = useState('');
  const [measurementTakenBy, setMeasurementTakenBy] = useState('');
  const [fit1Date, setFit1Date] = useState(''); const [fit1Notes, setFit1Notes] = useState(''); const [fit1CustomerName, setFit1CustomerName] = useState(''); const [fit1SalesRep, setFit1SalesRep] = useState('');
  const [fit2Date, setFit2Date] = useState(''); const [fit2Notes, setFit2Notes] = useState(''); const [fit2CustomerName, setFit2CustomerName] = useState(''); const [fit2SalesRep, setFit2SalesRep] = useState('');
  const [fit3Date, setFit3Date] = useState(''); const [fit3Notes, setFit3Notes] = useState(''); const [fit3CustomerName, setFit3CustomerName] = useState(''); const [fit3SalesRep, setFit3SalesRep] = useState('');
  const [signatureFile, setSignatureFile] = useState<File | null>(null);
  const [customerPrintNameSig, setCustomerPrintNameSig] = useState('');
  const [rushRequired, setRushRequired] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [errors, setErrors] = useState<{[k:string]: string}>({});

  const validate = () => {
    const e: {[k:string]: string} = {};
    if (!customerName.trim()) e.customerName = 'Required';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Invalid email';
    if (!termsAccepted) e.termsAccepted = 'Accept terms to submit';
    if (!estimatedCompletionDate.trim()) e.estimatedCompletionDate = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = () => {
    if (!validate()) return;
    onSubmit({
      customerName, telephone, email, estimatedCompletionDate,
      garmentType, quantity, description,
      workOrderNumber, orderDate, csrName, estimatedPickupDate, measurementTakenBy,
      fitting: [
        { date: fit1Date, notes: fit1Notes, customerPrintName: fit1CustomerName, salesRep: fit1SalesRep },
        { date: fit2Date, notes: fit2Notes, customerPrintName: fit2CustomerName, salesRep: fit2SalesRep },
        { date: fit3Date, notes: fit3Notes, customerPrintName: fit3CustomerName, salesRep: fit3SalesRep }
      ],
      signature: signatureFile ? signatureFile.name : null,
      customerPrintNameSig, rushRequired, termsAccepted
    });
  };

  const portalRoot2 = document.getElementById('portal-root') || document.body;
  return ReactDOM.createPortal(
    <>
      <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', zIndex: 9998 }} />
      <div style={{ position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }}>
        <div style={{ background: '#FFFFFF', borderRadius: 12, boxShadow: '0 20px 40px rgba(0,0,0,0.25)', width: 'min(980px, 92vw)', maxHeight: '92vh', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-primary)' }}>{title}</div>
          <button className="btn btn-ghost btn-sm" onClick={onClose}>Close</button>
        </div>
        <div style={{ padding: 20, overflowY: 'auto', display: 'grid', gap: 16 }}>
          <div style={titleS}>Customer Information</div>
          <div style={grid2S}>
            <div>
              <input value={customerName} onChange={e => setCustomerName(e.target.value)} placeholder="Customer Name" style={inputS} />
              {errors.customerName && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.customerName}</div>}
            </div>
            <div>
              <input value={telephone} onChange={e => setTelephone(e.target.value)} placeholder="Telephone" style={inputS} />
              {errors.telephone && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.telephone}</div>}
            </div>
            <div>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" style={inputS} />
              {errors.email && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.email}</div>}
            </div>
            <div>
              <input type="date" value={estimatedCompletionDate} onChange={e => setEstimatedCompletionDate(e.target.value)} placeholder="Estimated Completion Date" style={inputS} />
              {errors.estimatedCompletionDate && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.estimatedCompletionDate}</div>}
            </div>
          </div>

          <div style={titleS}>Garment Details</div>
          <div style={grid2S}>
            <input value={garmentType} onChange={e => setGarmentType(e.target.value)} placeholder="Garment Type" style={inputS} />
            <input type="number" value={quantity} onChange={e => setQuantity(Number(e.target.value))} placeholder="Quantity" style={inputS} />
          </div>
          <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Description" rows={3} className="form-textarea" />

          <div style={titleS}>Work Order Details</div>
          <div style={grid2S}>
            <input value={workOrderNumber} onChange={e => setWorkOrderNumber(e.target.value)} placeholder="Work Order Number" style={inputS} />
            <input type="date" value={orderDate} onChange={e => setOrderDate(e.target.value)} placeholder="Order Date" style={inputS} />
            <input value={csrName} onChange={e => setCsrName(e.target.value)} placeholder="CSR Name" style={inputS} />
            <input type="date" value={estimatedPickupDate} onChange={e => setEstimatedPickupDate(e.target.value)} placeholder="Estimated Pick-Up Date" style={inputS} />
            <input value={measurementTakenBy} onChange={e => setMeasurementTakenBy(e.target.value)} placeholder="Measurement Taken By" style={inputS} />
          </div>

          <div style={titleS}>Fitting Details</div>
          <div style={grid3S}>
            <div style={{ display: 'grid', gap: 8 }}>
              <div style={{ fontWeight: 600, color: '#64748B' }}>1st Fitting</div>
              <input type="date" value={fit1Date} onChange={e => setFit1Date(e.target.value)} placeholder="Fitting Date" style={inputS} />
              <textarea rows={2} value={fit1Notes} onChange={e => setFit1Notes(e.target.value)} placeholder="Notes" className="form-textarea" />
              <input value={fit1CustomerName} onChange={e => setFit1CustomerName(e.target.value)} placeholder="Customer Print Name" style={inputS} />
              <input value={fit1SalesRep} onChange={e => setFit1SalesRep(e.target.value)} placeholder="Sales Representative" style={inputS} />
            </div>
            <div style={{ display: 'grid', gap: 8 }}>
              <div style={{ fontWeight: 600, color: '#64748B' }}>2nd Fitting</div>
              <input type="date" value={fit2Date} onChange={e => setFit2Date(e.target.value)} placeholder="Fitting Date" style={inputS} />
              <textarea rows={2} value={fit2Notes} onChange={e => setFit2Notes(e.target.value)} placeholder="Notes" className="form-textarea" />
              <input value={fit2CustomerName} onChange={e => setFit2CustomerName(e.target.value)} placeholder="Customer Print Name" style={inputS} />
              <input value={fit2SalesRep} onChange={e => setFit2SalesRep(e.target.value)} placeholder="Sales Representative" style={inputS} />
            </div>
            <div style={{ display: 'grid', gap: 8 }}>
              <div style={{ fontWeight: 600, color: '#64748B' }}>3rd Fitting</div>
              <input type="date" value={fit3Date} onChange={e => setFit3Date(e.target.value)} placeholder="Fitting Date" style={inputS} />
              <textarea rows={2} value={fit3Notes} onChange={e => setFit3Notes(e.target.value)} placeholder="Notes" className="form-textarea" />
              <input value={fit3CustomerName} onChange={e => setFit3CustomerName(e.target.value)} placeholder="Customer Print Name" style={inputS} />
              <input value={fit3SalesRep} onChange={e => setFit3SalesRep(e.target.value)} placeholder="Sales Representative" style={inputS} />
            </div>
          </div>

          <div style={titleS}>Signature & Confirmation</div>
          <div style={grid2S}>
            <input type="file" onChange={e => setSignatureFile(e.target.files ? e.target.files[0] : null)} style={{ width: '100%' }} />
            <input value={customerPrintNameSig} onChange={e => setCustomerPrintNameSig(e.target.value)} placeholder="Customer Print Name" style={inputS} />
            <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input type="checkbox" checked={rushRequired} onChange={e => setRushRequired(e.target.checked)} /> Rush Required
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input type="checkbox" checked={termsAccepted} onChange={e => setTermsAccepted(e.target.checked)} /> Terms & Conditions Acceptance
            </label>
            {errors.termsAccepted && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.termsAccepted}</div>}
          </div>
        </div>
        <div style={{ padding: '12px 20px', borderTop: '1px solid #E2E8F0', display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
          <button className="btn btn-secondary btn-sm" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary btn-sm" onClick={submit}>Submit</button>
        </div>
      </div>
      </div>
    </>,
    portalRoot2
  );
}

function ServiceDrawer({ ctx, products, setProducts, onClose, recomputePricing }: {
  ctx: { open: boolean; productIndex: number | null; serviceType: 'text_embroidery' | 'image_embroidery' | 'alteration' | 'manufacturing' | null; serviceId?: string | null },
  products: any[],
  setProducts: React.Dispatch<React.SetStateAction<any[]>>,
  onClose: () => void,
  recomputePricing: (p: any) => any
}) {
  const p = (ctx.productIndex != null) ? products[ctx.productIndex] : null;
  const [entries, setEntries] = React.useState<any[]>([]);
  const [newItem, setNewItem] = React.useState<any>({});
  const title = ctx.serviceType === 'text_embroidery' ? 'Edit Text Embroidery'
    : ctx.serviceType === 'image_embroidery' ? 'Edit Image Embroidery'
    : ctx.serviceType === 'alteration' ? 'Edit Alteration'
    : ctx.serviceType === 'manufacturing' ? 'Edit Manufacturing'
    : 'Edit Service';
  React.useEffect(() => {
    if (!ctx.open || !p || !ctx.serviceType) return;
    let arr: any[] = [];
    if (ctx.serviceType === 'text_embroidery') arr = p.textEmbroideryEntries || [];
    if (ctx.serviceType === 'image_embroidery') arr = p.imageEmbroideryEntries || [];
    if (ctx.serviceType === 'alteration') arr = p.alterationEntries || [];
    if (ctx.serviceType === 'manufacturing') arr = p.manufacturingEntries || [];
    setEntries(arr.map((e: any) => ({ ...e })));
    setNewItem({});
  }, [ctx.open, ctx.productIndex, ctx.serviceType]);
  const assignBack = (nextEntries: any[]) => {
    if (ctx.productIndex == null || !ctx.serviceType) return;
    setProducts(prev => {
      const nxt = [...prev];
      const prod = { ...nxt[ctx.productIndex!] };
      if (ctx.serviceType === 'text_embroidery') prod.textEmbroideryEntries = nextEntries;
      if (ctx.serviceType === 'image_embroidery') prod.imageEmbroideryEntries = nextEntries;
      if (ctx.serviceType === 'alteration') prod.alterationEntries = nextEntries;
      if (ctx.serviceType === 'manufacturing') prod.manufacturingEntries = nextEntries;
      nxt[ctx.productIndex!] = recomputePricing(prod);
      return nxt;
    });
  };
  const addNew = () => {
    const id = 'svc-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8);
    const obj = { id, ...newItem };
    const requiredCharge = typeof obj.charge === 'number' && !Number.isNaN(obj.charge);
    if (!requiredCharge) return;
    const next = [...entries, obj];
    setEntries(next);
    assignBack(next);
    setNewItem({});
  };
  const updateRow = (idx: number, patch: any) => {
    const next = entries.map((e, i) => i === idx ? { ...e, ...patch } : e);
    setEntries(next);
    assignBack(next);
  };
  const deleteRow = (idx: number) => {
    const next = entries.filter((_, i) => i !== idx);
    setEntries(next);
    assignBack(next);
  };
  const field = (label: string, value: any, onChange: (v: any) => void, type: 'text' | 'number' = 'text') => (
    <div style={{ display: 'grid', gap: 6 }}>
      <div style={{ color: '#64748B', fontSize: '0.78rem' }}>{label}</div>
      <input
        className="form-input"
        type={type}
        value={value ?? ''}
        onChange={e => onChange(type === 'number' ? Number(e.target.value) : e.target.value)}
        style={{ border: '1px solid #E2E8F0', borderRadius: 10, padding: 8 }}
      />
    </div>
  );
  const renderRowEditor = (e: any, i: number) => {
    if (ctx.serviceType === 'text_embroidery') {
      return (
        <div key={e.id} style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0,1fr)) auto', gap: 8, alignItems: 'end' }}>
          {field('Text', e.text, v => updateRow(i, { text: v }))}
          {field('Placement', e.placement, v => updateRow(i, { placement: v }))}
          {field('Thread Color', e.threadColor, v => updateRow(i, { threadColor: v }))}
          {field('Charges', e.charge, v => updateRow(i, { charge: v }), 'number')}
          <button className="btn btn-ghost btn-sm" onClick={() => deleteRow(i)}>Delete</button>
        </div>
      );
    }
    if (ctx.serviceType === 'image_embroidery') {
      return (
        <div key={e.id} style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0,1fr)) auto', gap: 8, alignItems: 'end' }}>
          {field('Placement', e.placement, v => updateRow(i, { placement: v }))}
          {field('Stitch Type', e.stitchType, v => updateRow(i, { stitchType: v }))}
          {field('Charges', e.charge, v => updateRow(i, { charge: v }), 'number')}
          <button className="btn btn-ghost btn-sm" onClick={() => deleteRow(i)}>Delete</button>
        </div>
      );
    }
    if (ctx.serviceType === 'alteration') {
      return (
        <div key={e.id} style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0,1fr)) auto', gap: 8, alignItems: 'end' }}>
          {field('Alteration Type', e.alterationType, v => updateRow(i, { alterationType: v }))}
          {field('Description', e.description, v => updateRow(i, { description: v }))}
          {field('Charges', e.charge, v => updateRow(i, { charge: v }), 'number')}
          <button className="btn btn-ghost btn-sm" onClick={() => deleteRow(i)}>Delete</button>
        </div>
      );
    }
    return (
      <div key={e.id} style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0,1fr)) auto', gap: 8, alignItems: 'end' }}>
        {field('Manufacturing Type', e.manufacturingType, v => updateRow(i, { manufacturingType: v }))}
        {field('Notes', e.notes, v => updateRow(i, { notes: v }))}
        {field('Charges', e.charge, v => updateRow(i, { charge: v }), 'number')}
        <button className="btn btn-ghost btn-sm" onClick={() => deleteRow(i)}>Delete</button>
      </div>
    );
  };
  const renderNewForm = () => {
    if (ctx.serviceType === 'text_embroidery') {
      return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0,1fr)) auto', gap: 8, alignItems: 'end' }}>
          {field('Text', newItem.text, v => setNewItem((s: any) => ({ ...s, text: v })))}
          {field('Placement', newItem.placement, v => setNewItem((s: any) => ({ ...s, placement: v })))}
          {field('Thread Color', newItem.threadColor, v => setNewItem((s: any) => ({ ...s, threadColor: v })))}
          {field('Charges', newItem.charge, v => setNewItem((s: any) => ({ ...s, charge: v })), 'number')}
          <button className="btn btn-secondary btn-sm" onClick={addNew}>Add</button>
        </div>
      );
    }
    if (ctx.serviceType === 'image_embroidery') {
      return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0,1fr)) auto', gap: 8, alignItems: 'end' }}>
          {field('Placement', newItem.placement, v => setNewItem((s: any) => ({ ...s, placement: v })))}
          {field('Stitch Type', newItem.stitchType, v => setNewItem((s: any) => ({ ...s, stitchType: v })))}
          {field('Charges', newItem.charge, v => setNewItem((s: any) => ({ ...s, charge: v })), 'number')}
          <button className="btn btn-secondary btn-sm" onClick={addNew}>Add</button>
        </div>
      );
    }
    if (ctx.serviceType === 'alteration') {
      return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0,1fr)) auto', gap: 8, alignItems: 'end' }}>
          {field('Alteration Type', newItem.alterationType, v => setNewItem((s: any) => ({ ...s, alterationType: v })))}
          {field('Description', newItem.description, v => setNewItem((s: any) => ({ ...s, description: v })))}
          {field('Charges', newItem.charge, v => setNewItem((s: any) => ({ ...s, charge: v })), 'number')}
          <button className="btn btn-secondary btn-sm" onClick={addNew}>Add</button>
        </div>
      );
    }
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0,1fr)) auto', gap: 8, alignItems: 'end' }}>
        {field('Manufacturing Type', newItem.manufacturingType, v => setNewItem((s: any) => ({ ...s, manufacturingType: v })))}
        {field('Notes', newItem.notes, v => setNewItem((s: any) => ({ ...s, notes: v })))}
        {field('Charges', newItem.charge, v => setNewItem((s: any) => ({ ...s, charge: v })), 'number')}
        <button className="btn btn-secondary btn-sm" onClick={addNew}>Add</button>
      </div>
    );
  };
  return (
    <DetailDrawer
      isOpen={ctx.open}
      onClose={onClose}
      title={title}
      subtitle={p ? p.name : undefined}
    >
      <div style={{ display: 'grid', gap: 12 }}>
        <div style={{ fontWeight: 700, color: '#0F172A' }}>Existing</div>
        <div style={{ display: 'grid', gap: 8 }}>
          {entries.length > 0 ? entries.map((e, i) => renderRowEditor(e, i)) : <div style={{ color: '#64748B' }}>No entries yet.</div>}
        </div>
        <div style={{ height: 1, background: '#E2E8F0', margin: '8px 0' }} />
        <div style={{ fontWeight: 700, color: '#0F172A' }}>Add New</div>
        {renderNewForm()}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
          <button className="btn btn-ghost btn-sm" onClick={onClose}>Close</button>
        </div>
      </div>
    </DetailDrawer>
  );
}
