import React, { useState } from 'react';
import MasterLayout from './components/MasterLayout';
import { StatusBadge } from '../../../components/SharedComponents';

export default function SchoolMaster() {
  const primaryNames = [
    'ADELAIDE PRIMARY',
    'ALBURY SAYLES',
    'C.W SAWYER',
    'CARLTON FRANCIS',
    'CENTREVILLE',
    'CLARIDGE',
    'CLEVELAND',
    'COLUMBUS PRIMARY',
    'E.P ROBERTS',
    'EVA HILTON',
    'GAMBIER PRIMARY',
    'GARVIN TYNES',
    'GERALD CASH',
    'PALMDALE PRIMARY',
    'REMNANT',
    'RIDGELAND',
    'SADIE CURTIS',
    'SANDILANDS PRIMARY',
    'ST.CECILIA',
    'ST.FRANCIS & JOSEPH',
    'ST.THOMAS MOORE',
    'STEPHEN DILLETT',
    'SYBIL STRACHAN',
    'T.G GLOVER',
    'THELMA GIBSON',
    'URIAH MCPHEE',
    'WOODCOCK PRIMARY',
    'XAVIER',
    'YELLOW ELDER',
    'AMY ROBERTS PRIMARY',
    'CENTRAL ABACO PRIMARY',
    'CHEROKEE SOUND',
    "COOPER'S TOWN",
    'CROSSING ROCK',
    'FOX TOWN',
    'GREAT GUANA CAY',
    'HOPE TOWN PRIMARY',
    'J.A PINDER PRIMARY',
    'MAN-O-WAR CAY PRIMARY',
    'TREASURE CAY',
    'DEEP CREEK PRIMARY',
    'EMILY G. PETTY',
    'EMMA COOPER PRIMARY',
    'GREEN CASTLE PRIMARY',
    'GREGORY TOWN PRIMARY',
    'JAMES CISTERN',
    'LAURA.L ANDERSON',
    'P.A GIBSON PRIMARY',
    'ROCK SOUND PRIMARY',
    'TARPUM BAY PRIMARY',
    'WEMYSS BIGHT PRIMARY',
    'FOREST PRIMARY',
    'GEORGE TOWN PRIMARY',
    'MOSS TOWN PRIMARY',
    'MOUNT THOMPSON PRIMARY',
    "ROKER'S POINT PRIMARY",
    'ROLLEVILLE PRIMARY',
    'STUART MANOR',
    'WILLIAMS TOWN',
    'BERTRAM. A NEWTON',
    'BEHRING POINT PRIMARY',
    'BOWEN SOUND PRIMARY',
    'CLARA.E.EVANS',
    'FRESH CREEK PRIMARY',
    'LOWE SOUND PRIMARY',
    'ROZELDA.M WOODSIDE',
    'STANIARD CREEK PRIMARY',
    'BURNT ROCK PRIMARY',
    'DUMFRIES PRIMARY SCHOOL',
    'EUTHAL RODGERS PRIMARY',
    'HIGH ROCK PRIMARY',
    'LOVELY BAY PRIMARY',
    'NEW BIGHT PRIMARY',
    'ORANGE CREEK PRIMARY',
    'PIRATES WELL PRIMARY',
    'SALINA POINT PRIMARY',
    'SNUG CORNER PRIMARY SCHOOL',
    'ULRIC FERGUSON PRIMARY',
    'UNITED ESTATES PRIMARY',
    'BARTLETT HILL PRIMARY',
    'BIMINI PRIMARY',
    'EAST END PRIMARY',
    'FREEPORT PRIMARY',
    'HUGH CAMPBELL',
    'LEWIS YARD PRIMARY',
    'MARTIN TOWN PRIMARY',
    'MAURICE MOORE',
    'WALTER PARKER PRIMARY',
    'WEST END PRIMARY',
    'SIMMS PRIMARY',
    "LOWER DEADMAN'S CAY PRIMARY",
    'MANGROVE BUSH PRIMARY'
  ];
  const juniorNames = [
    'S.C McPherson',
    'A.F Adderley',
    'H.O NASH',
    'L.W YOUNG',
    'D.W DAVIS',
    'T.A THOMPSON',
    'C.H REEVES',
    'JACK HAYWARD',
    'SISTER MARY P. RUSSELL JUNIOR',
    'Holmes Rock Junior High'
  ];
  const seniorNames = [
    'R.M BAILEY',
    'C.I GIBSON',
    'Doris Johnson',
    'C.V BETHEL',
    'GOVERNMENT HIGH SCHOOL',
    'C.R WALKER',
    'C.C SWEETING',
    'CENTRAL ELEUTHERA HIGH',
    'PRESTON.H ALBURY',
    'CENTRAL ANDROS HIGH SCHOOL',
    "ST.GEORGE'S HIGH",
    'North Long Island High'
  ];
  const secondaryNames = [
    'ANATOL RODGERS',
    'L.N COAKLEY',
    'NORTH ELEUTHERA HIGH SCHOOL',
    'MANGROVE CAY  HIGH SCHOOL',
    'SOUTH ANDROS HIGH',
    'EIGHT MILE ROCK HIGH',
    'N.G.M MAJOR',
    'ADMIRAL FERGUSON HIGH',
    'Huntley P Christie',
    'SHERLIN C BOOTLE',
    'PATRICK J BETHEL',
    'Aquinas College'
  ];
  const allAgeNames = [
    'HARBOUR ISLAND ALL AGE',
    'INAGUA All AGE ALL AGE',
    'R.N GOMEZ COMPREHENSIVE',
    'GRAND CAY COMPREHENSIVE',
    'BLACK POINT ALL AGE',
    'FARMERS CAY COMPREHENSIVE SCHOOL',
    'STANIEL CAY / Aurelia Miller Comprehensive',
    'Samuel GUY PINDER ALL AGE',
    'SWEETINGS CAY COMPREHENSIVE',
    'THE BEACON SCHOOL',
    'EXUMA SCHOOL FOR EXCEPTIONAL LEARNERS',
    'LOFTUS A ROKER HIGH',
    "MOORE'S ISLAND ALL AGE",
    'RUM CAY ALL AGE',
    'NASSAU CHRISTIAN ACADEMY',
    'teleos Christian School',
    "MOORE'S ISLAND ALL AGE",
    'Westminster',
    "Queen's College",
    'Kingsway',
    'Bahamas Academy',
    'New Providence Classical',
    'C.W Saunders',
    'Old Bight Primary',
    "Arthur's Town Comprehensive School"
  ];
  const [data] = useState([
    ...primaryNames.map((name, idx) => ({
      id: `SCH-${String(idx + 1).padStart(3, '0')}`,
      name,
      type: 'PRIMARY SCHOOL',
      status: 'Active'
    })),
    ...juniorNames.map((name, jdx) => ({
      id: `SCH-${String(primaryNames.length + jdx + 1).padStart(3, '0')}`,
      name,
      type: 'JUNIOR HIGH SCHOOL',
      status: 'Active'
    })),
    ...seniorNames.map((name, sdx) => ({
      id: `SCH-${String(primaryNames.length + juniorNames.length + sdx + 1).padStart(3, '0')}`,
      name,
      type: 'Senior High School',
      status: 'Active'
    })),
    ...secondaryNames.map((name, xdx) => ({
      id: `SCH-${String(primaryNames.length + juniorNames.length + seniorNames.length + xdx + 1).padStart(3, '0')}`,
      name,
      type: 'SECONDARY SCHOOL',
      status: 'Active'
    })),
    ...allAgeNames.map((name, adx) => ({
      id: `SCH-${String(primaryNames.length + juniorNames.length + seniorNames.length + secondaryNames.length + adx + 1).padStart(3, '0')}`,
      name,
      type: 'ALL-AGE SCHOOL',
      status: 'Active'
    }))
  ]);

  const [modalOpen, setModalOpen] = useState(false);
  const [activeRecord, setActiveRecord] = useState(null);
  const [modalMode, setModalMode] = useState('add');

  const handleAdd = (mode, record) => {
    setModalMode(mode);
    setActiveRecord(record || {});
    setModalOpen(true);
  };

  const handleSave = () => {
    // Simulate save
    setModalOpen(false);
  };

  const columns = [
    { key: 'name', label: 'SCHOOL NAME', render: (row) => <span className="font-medium text-gray-900">{row.name}</span> },
    { key: 'type', label: 'SCHOOL TYPE' },
    { key: 'status', label: 'STATUS', render: (row) => <StatusBadge status={row.status} /> },
  ];

  const renderModalContent = (record, mode) => (
    <div className="grid grid-cols-2 gap-6">
      <div className="form-section col-span-2">
        <div className="form-section-title">Basic Information</div>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="mh-label">School Name *</label>
            <input type="text" className="w-full mh-input" defaultValue={record?.name} disabled={mode === 'view'} />
          </div>
          <div>
            <label className="mh-label">School Code</label>
            <input type="text" className="w-full mh-input" placeholder="e.g., BHS-ISB" disabled={mode === 'view'} />
          </div>
          <div>
            <label className="mh-label">School Type</label>
            <select className="w-full mh-input" defaultValue={record?.type} disabled={mode === 'view'}>
              <option>PRIMARY SCHOOL</option>
              <option>JUNIOR HIGH SCHOOL</option>
              <option>Senior High School</option>
              <option>SECONDARY SCHOOL</option>
              <option>ALL-AGE SCHOOL</option>
            </select>
          </div>
          <div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <MasterLayout
      title="School Master"
      breadcrumbs="Master / Schools"
      columns={columns}
      data={data}
      filterKey="type"
      filterLabel="School Type"
      onAdd={handleAdd}
      onSave={handleSave}
      isModalOpen={modalOpen}
      onModalClose={() => setModalOpen(false)}
      activeRecord={activeRecord}
      modalMode={modalMode}
      renderModalContent={renderModalContent}
      showSelect={false}
    />
  );
}
