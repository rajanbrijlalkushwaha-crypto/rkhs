// All company details live here. Edit this file to update the website text.

import blindFlange from '../assets/gallery/01-blind-flange.jpg'
import gaugePlate from '../assets/gallery/02-gauge-plate-pig.jpg'
import pigHandling from '../assets/gallery/03-pig-handling.jpg'
import pigInsertion from '../assets/gallery/04-pig-insertion.jpg'
import hoseSetup from '../assets/gallery/05-hose-setup.jpg'
import flangeBolting from '../assets/gallery/06-flange-bolting-wide.jpg'
import flangeTorque from '../assets/gallery/07-flange-torque-wide.jpg'
import pigLoading from '../assets/gallery/09-pig-loading-wide.jpg'
import cleaningPig from '../assets/gallery/10-cleaning-pig.jpg'
import pumpUnit from '../assets/gallery/11-pump-unit-wide.jpg'
import valveBolting from '../assets/gallery/12-valve-bolting.jpg'
import crewCompressor from '../assets/gallery/13-crew-compressor-wide.jpg'
import lineEnds from '../assets/gallery/16-line-ends-trench.jpg'

import gailLogo from '../assets/clients/gail.png'
import bpclLogo from '../assets/clients/bpcl.png'
import iocLogo from '../assets/clients/indianoil.png'
import ltLogo from '../assets/clients/lt.png'
import nmdcLogo from '../assets/clients/nmdc.jpg'
import nrpLogo from '../assets/clients/nrp.jpg'

export const company = {
  name: 'RK Hydrotesting Service',
  short: 'RK Hydrotesting',
  tagline: 'Pipeline Testing  |  Hydrotesting  |  Commissioning',
  phone: '+91 99345 35174',
  email: 'rkhydrotesting@gmail.com',
  address: 'India',
  // WhatsApp number: country code + number, digits only.
  whatsapp: '919934535174',
  whatsappMessage: 'Hello RK Hydrotesting Service, I have an enquiry about hydrotesting.',
}

// Home page slider. "focus" / "focusMobile" set which part of the photo stays visible when it is cropped.
export const heroSlides = [
  {
    image: blindFlange,
    focus: '50% 65%',
    focusMobile: '50% 92%',
    kicker: 'Hydrotesting Service',
    title: 'Tested under pressure.',
    accent: 'Proven before service.',
    text: 'Hydrostatic strength and leak testing, with a certified gauge and relief valve on every test.',
  },
  {
    image: flangeTorque,
    focus: '62% 40%',
    focusMobile: '50% 45%',
    kicker: 'Test Preparation',
    title: 'Blinds bolted up.',
    accent: 'Ready for pressure.',
    text: 'End closures are tightened with hydraulic wrenches before the line is filled and tested.',
  },
  {
    image: pumpUnit,
    focus: '50% 45%',
    focusMobile: '50% 45%',
    kicker: 'Pressurisation',
    title: 'The power to reach',
    accent: 'test pressure.',
    text: 'Diesel-driven pump units bring the filled line up to test pressure.',
  },
  {
    image: gaugePlate,
    focus: '50% 25%',
    focusMobile: '50% 32%',
    kicker: 'Pipeline Gauging',
    title: 'The bore checked',
    accent: 'before the test.',
    text: 'Gauge plates are fitted to the pig and run through the line to confirm the internal bore.',
  },
  {
    image: pigHandling,
    focus: '50% 18%',
    focusMobile: '50% 35%',
    kicker: 'Pipeline Cleaning',
    title: 'Pig runs that',
    accent: 'clear the line.',
    text: 'Cleaning pig runs remove debris and prepare the line for filling and hydrotesting.',
  },
  {
    image: pigLoading,
    focus: '68% 62%',
    focusMobile: '62% 60%',
    kicker: 'Pig Launching',
    title: 'Pig loaded.',
    accent: 'Line ready to run.',
    text: 'Pigs are loaded at the line end and run through for cleaning, gauging and swabbing.',
  },
  {
    image: pigInsertion,
    focus: '100% 60%',
    focusMobile: '78% 75%',
    kicker: 'Field Crew',
    title: 'A trained crew',
    accent: 'at the line end.',
    text: 'Our field team handles cleaning, gauging, hydrotesting and swabbing on site.',
  },
  {
    image: hoseSetup,
    focus: '50% 60%',
    focusMobile: '50% 88%',
    kicker: 'Filling & Dewatering',
    title: 'Pumps and compressors',
    accent: 'ready on site.',
    text: 'Filling pumps, pressurisation pumps and compressors brought to the test section.',
  },
  {
    image: flangeBolting,
    focus: '62% 60%',
    focusMobile: '75% 60%',
    kicker: 'Test Set-up',
    title: 'Every flange tight.',
    accent: 'Every joint checked.',
    text: 'Flanged joints are tightened and checked before the line is put under pressure.',
  },
]

export const stats = [
  { value: 168, suffix: '+', label: 'Km in completed projects' },
  { value: 9, suffix: '', label: 'Projects completed' },
  { value: 36, suffix: '"', label: 'Largest diameter tested' },
  { value: 450, suffix: ' bar', label: 'Max test pressure capacity' },
]

export const services = [
  {
    id: 'hydrotesting',
    title: 'Mainline Hydrotesting',
    image: flangeTorque,
    short: 'Hydrostatic strength and leak testing of cross-country oil, gas and RLNG pipelines.',
    points: ['Test section planning & pressure profile', 'Hold-period monitoring with chart recorders', 'Dead-weight tester verification', 'Test packs as per client spec'],
  },
  {
    id: 'cleaning',
    title: 'Pipeline Cleaning & Gauging',
    image: cleaningPig,
    short: 'Pig runs with cleaning and gauging plates to prove bore and remove construction debris.',
    points: ['Foam, brush & bi-di pig runs', 'Aluminium gauge-plate inspection', 'Launcher / receiver set-up', 'Run reports with photographs'],
  },
  {
    id: 'dewatering',
    title: 'Dewatering & Swabbing',
    image: crewCompressor,
    short: 'Removal of test water and drying of the line after a successful hydrotest.',
    points: ['High-volume compressor-driven pig trains', 'Swab runs until dry-out criteria met', 'Controlled water discharge', 'Ready for nitrogen purging & commissioning'],
  },
  {
    id: 'crossings',
    title: 'HDD & Crossing Pre-tests',
    image: lineEnds,
    short: 'Pre- and post-installation hydrotests for HDD, river, road and rail crossing sections.',
    points: ['Pre-pull strength tests', 'Post-installation leak tests', 'Short-section mobilisation', 'Fast turnaround for spreads'],
  },
  {
    id: 'cgd',
    title: 'City Gas Distribution Networks',
    image: '/images/pipe-repair.jpg',
    short: 'Testing of underground steel networks for CGD projects — 4" to 12" steel lines.',
    points: ['Steel network section testing', 'Station & spur-line testing', 'Coordination with CGD operator', 'Documentation for PNGRB compliance'],
  },
  {
    id: 'commissioning',
    title: 'Pre-Commissioning Support',
    image: valveBolting,
    short: 'Skilled manpower and equipment to take a tested line to commissioning.',
    points: ['Tie-in testing', 'Terminal & station piping tests', 'Equipment on hire with operators', 'Complete hand-over dossiers'],
  },
]

export const process = [
  { step: '01', title: 'Survey & Plan', text: 'Site review, test section split, elevation profile and procedure approval.' },
  { step: '02', title: 'Clean & Gauge', text: 'Pig runs remove debris and gauge plates confirm the internal bore.' },
  { step: '03', title: 'Fill & Stabilise', text: 'High-capacity fill pumps flood the line; air is vented and temperature stabilised.' },
  { step: '04', title: 'Pressurise & Hold', text: 'Line is raised to test pressure and held under recorded, witnessed monitoring.' },
  { step: '05', title: 'Dewater & Swab', text: 'Water is pushed out by pig trains and the line is swabbed dry.' },
  { step: '06', title: 'Document & Hand Over', text: 'Charts, logs, calibration and test certificates handed to client and PMC.' },
]

export const workforce = [
  { role: 'Hydrotesting Engineers', count: 3 },
  { role: 'Hydrotesting Technicians', count: 6 },
  { role: 'Hydrotesting Supervisors', count: 4 },
  { role: 'Hydrotesting Mechanics', count: 4 },
  { role: 'Pump Operators', count: 4 },
  { role: 'Riggers', count: 20 },
]

export const equipment = [
  { name: 'Air Compressor', spec: '1150 CFM', qty: 2 },
  { name: 'Air Compressor', spec: '600 CFM', qty: 2 },
  { name: 'Air Compressor', spec: '475 CFM', qty: 1 },
  { name: 'Filling Pump', spec: '400 m³/hr', qty: 1 },
  { name: 'Filling Pump', spec: '200 m³/hr', qty: 3 },
  { name: 'Pressurisation Pump', spec: '450 bar · 100 LPM', qty: 1 },
  { name: 'Pressurisation Pump', spec: '300 bar · 52 LPM', qty: 2 },
  { name: 'Pressurisation Pump', spec: '210 bar · 33 LPM', qty: 2 },
  { name: 'Dead-Weight Tester & Instruments', spec: 'Calibrated sets', qty: 4 },
  { name: 'Water Storage Tank', spec: 'Site tanks', qty: 4 },
  { name: 'DG Set', spec: '62 kVA', qty: 2 },
]

export const projects = [
  { client: 'JSE Infotech Pvt Ltd', owner: 'GAIL (India) Ltd', title: 'Hydrotesting of 12" gas pipeline (u/g), 50 km — JHBDPL project', size: '12" × 50 km', location: 'Odisha', year: '2021-22', status: 'Completed' },
  { client: 'NRP Projects Pvt Ltd', owner: 'Dhamra LNG', title: 'Cleaning, gauging, hydrotesting & swabbing of 36" RLNG pipeline on DAT, Dhamra', size: '36" × 1.2 km', location: 'Odisha', year: '2021-22', status: 'Completed' },
  { client: 'Amita Projects', owner: 'BPCL', title: 'Mainline hydrotesting, SSPL project Spread-02', size: '12" × 15 km, 16" × 32 km', location: 'Rajasthan / Maharashtra', year: '2021-22', status: 'Completed' },
  { client: 'TechLine', owner: 'IOCL', title: 'Mainline hydrotesting, Krishna filling station to IOCL CNG station', size: '4" & 10" × 9 km', location: 'Bagalkot, Karnataka', year: '2021-22', status: 'Completed' },
  { client: 'NKS Constructions & Engineering', owner: 'BPCL', title: 'Cleaning, hydrotesting & swabbing — CS u/g network, Jagatsinghpur & Kendrapara GA', size: '8" × 10 km', location: 'Odisha', year: '2022-23', status: 'Completed' },
  { client: 'MRM Construction', owner: 'BPCL', title: 'Underground steel network for CGD — Bargarh, Deogarh & Sambalpur', size: '10" × 11.2 km', location: 'Odisha', year: '2022-23', status: 'Completed' },
  { client: 'Krita Engineering Pvt Ltd', owner: 'GAIL (India) Ltd', title: 'HDD section hydrotest — Bhubaneswar-Cuttack-Paradip spurlines, JHBDPL Ph-II', size: '12" × 1.7 km', location: 'Odisha', year: '2022-23', status: 'Completed' },
  { client: 'Fast Safe Projects India Pvt Ltd', owner: 'IOCL', title: 'Steel pipeline network & associated works', size: '6" × 16 km', location: 'Guna, MP', year: '2022-23', status: 'Ongoing' },
  { client: 'Sopan O&M Company Pvt Ltd', owner: 'GAIL (India) Ltd', title: 'Spurlines under Bokaro-Angul pipeline, JHBDPL Phase-II', size: '12" × 28 km', location: 'Jharsuguda, Odisha', year: '2022-23', status: 'Completed' },
  { client: 'Shyam Telecom', owner: 'AGLP Gas Pvt Ltd', title: 'Kunigal to Hassan pipeline project', size: '8" × 10.6 km', location: 'Karnataka', year: '2023-24', status: 'Completed' },
  { client: 'Ario Infrastructure Pvt Ltd', owner: 'AGLP Gas Pvt Ltd', title: 'Kunigal to Hassan pipeline project', size: '12" × 11.34 km', location: 'Karnataka', year: '2023-24', status: 'Ongoing' },
  { client: 'L&T Construction', owner: 'NMDC Ltd', title: 'Pre & post hydrotesting of crossing sections — slurry pipeline', size: '22" & 24"', location: 'Chhattisgarh', year: '2023-24', status: 'Ongoing' },
]

// Newest first, used for the project tables.
export const projectsByYear = [...projects].sort((a, b) => b.year.localeCompare(a.year))

// Client logos for the home page strip.
// To add a logo: put the file in src/assets/clients and import it at the top of this file.
export const clients = [
  { name: 'GAIL (India) Ltd', logo: gailLogo },
  { name: 'Bharat Petroleum', logo: bpclLogo },
  { name: 'Indian Oil', logo: iocLogo },
  { name: 'L&T Construction', logo: ltLogo, round: true },
  { name: 'NMDC Ltd', logo: nmdcLogo },
  { name: 'NRP Projects', logo: nrpLogo, wide: true },
]

export const values = [
  { title: 'Safety First', text: 'Relief valves, certified gauges, exclusion zones and toolbox talks on every test.' },
  { title: 'Right First Time', text: 'Experienced engineers plan each section so tests pass and spreads keep moving.' },
  { title: 'Own Equipment', text: 'Pumps, compressors, tanks and DG sets owned and maintained in-house — no waiting on hire.' },
  { title: 'Complete Paperwork', text: 'Test packs, charts and calibration certificates prepared exactly to client and PMC format.' },
]

// Optional captions for the Gallery page. Key = file name in src/assets/gallery.
// Tip: end a landscape photo's file name with "-wide" to show it in a wide tile.
export const galleryCaptions = {
  '01-blind-flange.jpg': 'Blind flange bolted for hydrotest',
  '02-gauge-plate-pig.jpg': 'Fitting a gauge plate on the pig',
  '03-pig-handling.jpg': 'Preparing the pig at site',
  '04-pig-insertion.jpg': 'Crew working at the pipeline end',
  '05-hose-setup.jpg': 'Hose and compressor set-up',
  '06-flange-bolting-wide.jpg': 'Tightening flange bolts',
  '07-flange-torque-wide.jpg': 'Tightening a blind flange with a hydraulic wrench',
  '08-pig-assembly.jpg': 'Assembling the pig',
  '09-pig-loading-wide.jpg': 'Loading the pig into the line',
  '10-cleaning-pig.jpg': 'Pig ready at site',
  '11-pump-unit-wide.jpg': 'Diesel-driven pump unit',
  '12-valve-bolting.jpg': 'Valve and flange bolting',
  '13-crew-compressor-wide.jpg': 'Site crew with the compressor',
  '14-line-end-bolting.jpg': 'Bolting up the line end',
  '15-pump-unit-2-wide.jpg': 'Diesel-driven pump unit',
  '16-line-ends-trench.jpg': 'Crew at the line ends',
  '17-site-briefing-wide.jpg': 'Site briefing',
  '18-site-briefing-2.jpg': 'Site briefing',
  '19-pump-valves-wide.jpg': 'Pump piping and valves',
  '20-flange-joint.jpg': 'Working on a flange joint',
  '21-water-release-wide.jpg': 'Water release with the project team',
  '22-pooja-wide.jpg': 'Pooja at site',
  '23-pooja-2-wide.jpg': 'Pooja at site',
  '24-pooja-3-wide.jpg': 'Pooja at site',
}

// Photos shown on the home page, in this order.
export const homePhotos = [
  '08-pig-assembly.jpg',
  '13-crew-compressor-wide.jpg',
  '10-cleaning-pig.jpg',
  '12-valve-bolting.jpg',
  '17-site-briefing-wide.jpg',
  '14-line-end-bolting.jpg',
]

// Photo sources (keep this list if you publish the site — some licences require credit).
export const photoCredits = ['City Gas photo: Repair and welding of steam pipes — Wikimedia Commons, CC0']
