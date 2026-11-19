const dbStore = require('../services/dbStore');

// Anomaly detection helper: flags listings with abnormal price per sq.ft
const checkPriceAnomaly = (locality, propertyType, area, price) => {
  if (!area || area <= 0 || !price || price <= 0) return { isSuspicious: false, reason: '' };
  
  const pricePerSqFt = Math.round(price / area);
  
  // Locality benchmarks for Kolhapur
  const benchmarks = {
    'Rajarampuri': 4800,
    'Tarabai Park': 5900,
    'Shahupuri': 6200,
    'Nagala Park': 5400,
    'Kasba Bawada': 3800,
    'Ruikar Colony': 4400,
  };

  const benchmark = benchmarks[locality] || 4500;

  // Flag if price per sq.ft is 65% lower than locality benchmark (potential scam/misrepresentation)
  if (pricePerSqFt < benchmark * 0.35) {
    return {
      isSuspicious: true,
      reason: `Flagged: Price per sq.ft (₹${pricePerSqFt}) is abnormally low compared to ${locality} benchmark (₹${benchmark}). High probability of pricing error or fake listing.`
    };
  }

  // Flag if price per sq.ft is 3.5x higher than locality benchmark
  if (pricePerSqFt > benchmark * 3.5) {
    return {
      isSuspicious: true,
      reason: `Flagged: Price per sq.ft (₹${pricePerSqFt}) is unusually inflated compared to ${locality} benchmark (₹${benchmark}).`
    };
  }

  return { isSuspicious: false, reason: '' };
};

// @desc    Get all properties with multi-criteria search, filters, sort, pagination
// @route   GET /api/properties
// @access  Public
exports.getProperties = async (req, res, next) => {
  try {
    const {
      city,
      locality,
      propertyType,
      listingType,
      minPrice,
      maxPrice,
      bhk,
      status,
      sort,
      page = 1,
      limit = 12,
      search,
    } = req.query;

    const result = await dbStore.getProperties({
      city,
      locality,
      propertyType,
      listingType,
      minPrice,
      maxPrice,
      bhk,
      status,
      sort,
      page,
      limit,
      search,
    });

    res.status(200).json({
      success: true,
      count: result.properties.length,
      total: result.total,
      page: result.page,
      pages: result.pages,
      data: result.properties,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single property details
// @route   GET /api/properties/:id
// @access  Public
exports.getPropertyById = async (req, res, next) => {
  try {
    const property = await dbStore.getPropertyById(req.params.id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found with this ID',
      });
    }

    res.status(200).json({
      success: true,
      data: property,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new property listing
// @route   POST /api/properties
// @access  Private (Seller, Admin)
exports.createProperty = async (req, res, next) => {
  try {
    const {
      title,
      description,
      propertyType,
      listingType = 'Sale',
      price,
      city = 'Kolhapur',
      locality,
      address,
      pincode = '416001',
      area,
      bhk = '2 BHK',
      bathrooms = 2,
      balconies = 1,
      parking = '1 Covered Parking',
      propertyAge = 'New (0-1 yrs)',
      furnishing = 'Semi-Furnished',
      floor = 2,
      totalFloors = 5,
      amenities = [],
      images = [],
      ownerType = 'Direct Owner',
    } = req.body;

    if (!title || !description || !price || !area || !locality) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title, description, price, area, and locality.',
      });
    }

    // Run automated anomaly detection check
    const anomaly = checkPriceAnomaly(locality, propertyType, area, price);

    const propertyData = {
      title,
      description,
      propertyType,
      listingType,
      price: Number(price),
      city,
      locality,
      address,
      pincode,
      area: Number(area),
      bhk,
      bathrooms: Number(bathrooms),
      balconies: Number(balconies),
      parking,
      propertyAge,
      furnishing,
      floor: Number(floor),
      totalFloors: Number(totalFloors),
      amenities,
      images: images.length > 0 ? images : ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80'],
      seller: req.user._id || req.user.id,
      sellerName: req.user.name,
      sellerPhone: req.user.phone || '+91 98220 12345',
      sellerEmail: req.user.email,
      ownerType,
      isSuspicious: anomaly.isSuspicious,
      suspiciousReason: anomaly.reason,
      status: anomaly.isSuspicious ? 'pending' : 'approved',
    };

    const property = await dbStore.createProperty(propertyData);

    res.status(201).json({
      success: true,
      message: anomaly.isSuspicious 
        ? 'Property submitted for admin review due to pricing variance.'
        : 'Property published successfully!',
      data: property,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update existing property
// @route   PUT /api/properties/:id
// @access  Private (Owner Seller or Admin)
exports.updateProperty = async (req, res, next) => {
  try {
    let property = await dbStore.getPropertyById(req.params.id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found',
      });
    }

    // Verify ownership or admin privilege
    const userId = (req.user._id || req.user.id).toString();
    const sellerId = (property.seller?._id || property.seller || '').toString();

    if (sellerId !== userId && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this listing.',
      });
    }

    const updated = await dbStore.updateProperty(req.params.id, req.body);

    res.status(200).json({
      success: true,
      message: 'Property updated successfully',
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete property
// @route   DELETE /api/properties/:id
// @access  Private (Owner Seller or Admin)
exports.deleteProperty = async (req, res, next) => {
  try {
    const property = await dbStore.getPropertyById(req.params.id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found',
      });
    }

    const userId = (req.user._id || req.user.id).toString();
    const sellerId = (property.seller?._id || property.seller || '').toString();

    if (sellerId !== userId && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this listing.',
      });
    }

    await dbStore.deleteProperty(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Property deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get listings of currently logged-in seller
// @route   GET /api/properties/seller/my-listings
// @access  Private (Seller)
exports.getMyListings = async (req, res, next) => {
  try {
    const userId = (req.user._id || req.user.id).toString();
    const all = await dbStore.getProperties({ status: 'all', limit: 100 });
    const myListings = all.properties.filter(p => (p.seller?._id || p.seller || '').toString() === userId);

    res.status(200).json({
      success: true,
      count: myListings.length,
      data: myListings,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get summary of Kolhapur localities & average market rates
// @route   GET /api/properties/localities/summary
// @access  Public
exports.getLocalitySummary = async (req, res, next) => {
  try {
    const summary = [
      { locality: 'Rajarampuri', avgPricePerSqFt: 4850, annualGrowth: '+6.2%', activeListings: 280, demandRating: 'High' },
      { locality: 'Tarabai Park', avgPricePerSqFt: 5900, annualGrowth: '+7.8%', activeListings: 160, demandRating: 'Very High' },
      { locality: 'Shahupuri', avgPricePerSqFt: 6300, annualGrowth: '+5.1%', activeListings: 140, demandRating: 'Commercial Core' },
      { locality: 'Nagala Park', avgPricePerSqFt: 5400, annualGrowth: '+8.4%', activeListings: 95, demandRating: 'High' },
      { locality: 'Kasba Bawada', avgPricePerSqFt: 3800, annualGrowth: '+9.1%', activeListings: 210, demandRating: 'Rapid Growth' },
      { locality: 'Ruikar Colony', avgPricePerSqFt: 4400, annualGrowth: '+6.9%', activeListings: 110, demandRating: 'Steady' },
    ];

    res.status(200).json({
      success: true,
      data: summary,
    });
  } catch (error) {
    next(error);
  }
};
