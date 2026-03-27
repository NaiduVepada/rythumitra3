from fastapi import APIRouter
from app.utils.response import success_response

router = APIRouter()

SCHEMES = [
    {
        "id": "1",
        "name": "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
        "description": "Direct income support of ₹6000/year to farmer families in 3 equal installments of ₹2000.",
        "eligibility": "Small and marginal farmers with cultivable land up to 2 hectares.",
        "benefit": "₹6,000 per year",
        "how_to_apply": "Apply online at pmkisan.gov.in or visit your nearest Common Service Centre.",
        "official_url": "https://pmkisan.gov.in/",
        "category": "Income Support",
        "ministry": "Ministry of Agriculture & Farmers Welfare"
    },
    {
        "id": "2",
        "name": "Rythu Bandhu (Telangana)",
        "description": "Investment support for farmers in Telangana. ₹10,000 per acre per season for Rabi and Kharif.",
        "eligibility": "All farmers owning agricultural land in Telangana state.",
        "benefit": "₹10,000 per acre per season",
        "how_to_apply": "Contact your local agriculture officer or Mee Seva center.",
        "official_url": "https://pattadarpassbook.telangana.gov.in/",
        "category": "Investment Support",
        "ministry": "Government of Telangana - Agriculture Dept"
    },
    {
        "id": "3",
        "name": "PMFBY - Pradhan Mantri Fasal Bima Yojana",
        "description": "Comprehensive crop insurance scheme to financially support farmers suffering crop loss due to natural calamities.",
        "eligibility": "All farmers including sharecroppers and tenant farmers growing notified crops.",
        "benefit": "Crop insurance up to full sum insured at low premium.",
        "how_to_apply": "Apply at nearest bank branch, CSC, or via PMFBY portal before crop season.",
        "official_url": "https://pmfby.gov.in/",
        "category": "Crop Insurance",
        "ministry": "Ministry of Agriculture & Farmers Welfare"
    },
    {
        "id": "4",
        "name": "Rythu Vedika (Telangana)",
        "description": "Platform for farmers to raise grievances and get expert agricultural advice.",
        "eligibility": "All farmers in Telangana.",
        "benefit": "Direct access to agricultural experts, scheme guidance.",
        "how_to_apply": "Visit your village Rythu Vedika center.",
        "official_url": "https://agri.telangana.gov.in/",
        "category": "Farmer Services",
        "ministry": "Government of Telangana"
    },
    {
        "id": "5",
        "name": "Kisan Credit Card (KCC)",
        "description": "Provides affordable credit to farmers for their agricultural needs.",
        "eligibility": "Farmers, tenant farmers, sharecroppers, SHGs.",
        "benefit": "Credit up to ₹3 lakh at 4% interest rate.",
        "how_to_apply": "Apply at any nationalized bank with land records.",
        "official_url": "https://www.myscheme.gov.in/schemes/kcc",
        "category": "Credit & Loans",
        "ministry": "Ministry of Finance / NABARD"
    },
    {
        "id": "6",
        "name": "National Mission for Sustainable Agriculture (NMSA)",
        "description": "Promotes sustainable farming through organic inputs, micro-irrigation.",
        "eligibility": "All farmers willing to adopt sustainable farming practices.",
        "benefit": "Subsidies on drip/sprinkler irrigation, soil testing.",
        "how_to_apply": "Contact district agricultural officer.",
        "official_url": "https://nmsa.dac.gov.in/",
        "category": "Sustainable Farming",
        "ministry": "Ministry of Agriculture & Farmers Welfare"
    },
    {
        "id": "7",
        "name": "e-NAM (National Agriculture Market)",
        "description": "Online trading platform connecting farmers directly with buyers.",
        "eligibility": "All farmers with produce to sell and Aadhaar card.",
        "benefit": "Better price discovery, transparent auction.",
        "how_to_apply": "Register at enam.gov.in.",
        "official_url": "https://www.enam.gov.in/",
        "category": "Market Access",
        "ministry": "Ministry of Agriculture & Farmers Welfare"
    },
    {
        "id": "8",
        "name": "Soil Health Card Scheme",
        "description": "Provides soil health cards to farmers with information on nutrient status.",
        "eligibility": "All farmers across India.",
        "benefit": "Free soil testing, customized fertilizer recommendations.",
        "how_to_apply": "Contact local agriculture officer or soil testing laboratory.",
        "official_url": "https://soilhealth.dac.gov.in/",
        "category": "Soil Health",
        "ministry": "Ministry of Agriculture & Farmers Welfare"
    },
    {
        "id": "9",
        "name": "Pradhan Mantri Krishi Sinchai Yojana (PMKSY)",
        "description": "Motto of 'Har Khet Ko Pani', provides end-to-end solutions in irrigation supply chain.",
        "eligibility": "All agricultural fields with water source.",
        "benefit": "Subsidies on micro-irrigation systems.",
        "how_to_apply": "Apply through PMKSY official portal.",
        "official_url": "https://pmksy.gov.in/",
        "category": "Irrigation",
        "ministry": "Ministry of Jal Shakti / Agriculture"
    },
    {
        "id": "10",
        "name": "Paramparagat Krishi Vikas Yojana (PKVY)",
        "description": "Promotes clusters of organic farming and PGS certification.",
        "eligibility": "Groups of farmers (clusters) owning at least 50 acres.",
        "benefit": "Financial assistance for organic inputs and certification.",
        "how_to_apply": "Register as a cluster with the district agriculture office.",
        "official_url": "https://pgsindia-ncof.dac.gov.in/pkvy/",
        "category": "Organic Farming",
        "ministry": "Ministry of Agriculture & Farmers Welfare"
    },
    {
        "id": "11",
        "name": "National Livestock Mission",
        "description": "Focused on sustainable development of livestock sector.",
        "eligibility": "Individual farmers, SHGs, and entrepreneurs.",
        "benefit": "Up to 50% subsidy on establishment of livestock units.",
        "how_to_apply": "Apply via NLM portal.",
        "official_url": "https://nlm.udyamimitra.in/",
        "category": "Livestock",
        "ministry": "Ministry of Fisheries, Animal Husbandry & Dairying"
    },
    {
        "id": "12",
        "name": "PM Kusum Scheme",
        "description": "Installation of solar pumps and grid-connected solar power plants.",
        "eligibility": "Individual farmers, water user associations.",
        "benefit": "60% subsidy for standalone solar pumps.",
        "how_to_apply": "Apply through state DISCOM or MNRE portal.",
        "official_url": "https://pmkusum.mnre.gov.in/",
        "category": "Energy/Solar",
        "ministry": "Ministry of New and Renewable Energy"
    }
]

@router.get("/")
async def get_schemes(category: str = None):
    schemes = SCHEMES
    if category:
        schemes = [s for s in schemes if s["category"].lower() == category.lower()]
    return success_response(data=schemes)

@router.get("/{scheme_id}")
async def get_scheme_detail(scheme_id: str):
    for scheme in SCHEMES:
        if scheme["id"] == scheme_id:
            return success_response(data=scheme)
    return success_response(data=None, message="Scheme not found")
