"use client";

import { useEffect, useState } from "react";
import { upsertContentNext, createProduct, updateProduct, findProductBySlug } from '../../utils/api';

const DEFAULT_PRODUCTS = {
  products: [
    {
      slug: "synthetic-fibre",
      name: "Synthetic Fibre",
      category: "synthetic-fibre",
      bgImage: "/images/steel-fiber-img.png",
      description: "Empowering Fibre Reinforcement Technology",
      extraLine: "Recron 3s - Making a stronger world",
      logoImg: ["/images/recron-s3.png"],
      image: "/images/synthetic-fiber-p.png",
      overview: "Concrete often suffers from brittleness, low tensile strength, and shrinkage cracks. Synthetic Fibre, made from micro polyester and polypropylene, significantly enhances concrete performance by improving crack resistance, increasing tensile strength, and ensuring better bonding. It is specifically designed for projects facing repeated stress, temperature variations, and exposure to moisture. This fibre reinforcement technology provides long-lasting durability for industrial flooring, roads, bridges, and precast concrete applications.",
      benefits: [
        "Reduces shrinkage and plastic settlement cracks",
        "Improves impact resistance and toughness",
        "Enhances workability without compromising strength",
        "Provides uniform distribution throughout concrete mix",
        "Cost-effective alternative to traditional reinforcement methods"
      ],
      technicalSpecs: [
        { spec: "Fibre Type", value: "Micro Polyester & Polypropylene" },
        { spec: "Length", value: "6mm, 12mm, 19mm" },
        { spec: "Diameter", value: "18-32 microns" },
        { spec: "Tensile Strength", value: "≥ 300 MPa" },
        { spec: "Specific Gravity", value: "0.91" },
        { spec: "Melting Point", value: "≥ 160°C" },
        { spec: "Alkali Resistance", value: "Excellent" }
      ],
      applications: [
        "Industrial flooring and pavements",
        "Shotcrete and repair mortars",
        "Precast concrete panels",
        "Road construction and overlays",
        "Bridge decks and infrastructure",
        "Tunnel linings and underground structures"
      ],
      dosage: [
        { application: "General Construction", dosage: "0.6 - 1.0 kg/m³" },
        { application: "Industrial Flooring", dosage: "1.0 - 1.5 kg/m³" },
        { application: "Shotcrete", dosage: "1.5 - 3.0 kg/m³" },
        { application: "Precast Elements", dosage: "0.9 - 1.8 kg/m³" }
      ]
    },
    {
      slug: "steel-fiber",
      name: "Steel Fiber",
      category: "steel-fiber",
      bgImage: "/images/steel-fiber-img.png",
      description: "Ultimate Reinforcement for High-Performance Concrete",
      extraLine: "Dramix Steel Fibers - Engineered Excellence",
      logoImg: ["/images/dramix-logo.png"],
      image: "/images/steel-fiber-p.png",
      overview: "Steel Fiber represents the pinnacle of concrete reinforcement technology, providing exceptional tensile strength and crack resistance. Made from high-quality carbon steel, these fibers are engineered with hooked ends for superior mechanical anchorage in concrete matrix. They offer outstanding performance in applications requiring high impact resistance, fatigue strength, and durability under extreme loading conditions.",
      benefits: [
        "Superior crack control and post-crack performance",
        "Excellent fatigue resistance under cyclic loading",
        "High impact and blast resistance",
        "Reduces construction time by eliminating traditional reinforcement",
        "Maintains structural integrity in extreme conditions",
        "Cost-effective for high-performance applications"
      ],
      technicalSpecs: [
        { spec: "Material", value: "High Carbon Steel Wire" },
        { spec: "Length", value: "25mm, 35mm, 50mm, 60mm" },
        { spec: "Diameter", value: "0.5mm, 0.75mm, 1.0mm" },
        { spec: "Tensile Strength", value: "≥ 1100 MPa" },
        { spec: "Aspect Ratio", value: "45, 65, 80" },
        { spec: "End Shape", value: "Hooked" },
        { spec: "Surface", value: "Bright/Galvanized" }
      ],
      applications: [
        "Airport runways and taxiways",
        "Industrial heavy-duty flooring",
        "Tunnel segments and underground construction",
        "Precast concrete elements",
        "Suspended slabs and elevated structures",
        "Crash barriers and protective structures"
      ],
      dosage: [
        { application: "Industrial Flooring", dosage: "20 - 40 kg/m³" },
        { application: "Precast Elements", dosage: "25 - 50 kg/m³" },
        { application: "Tunnel Segments", dosage: "30 - 45 kg/m³" },
        { application: "Airport Pavements", dosage: "25 - 35 kg/m³" }
      ]
    },
    {
      slug: "basalt-fiber",
      name: "Basalt Fiber",
      category: "basalt-fiber",
      bgImage: "/images/basalt-fiber-img.png",
      description: "Natural Volcanic Rock Reinforcement",
      extraLine: "EcoFiber Basalt - Nature's Strongest Solution",
      logoImg: ["/images/ecofiber-logo.png"],
      image: "/images/basalt-fiber-p.png",
      overview: "Basalt Fiber is an eco-friendly reinforcement solution derived from natural volcanic basalt rock. This sustainable alternative offers excellent mechanical properties, superior chemical resistance, and outstanding thermal stability. With its natural composition and recyclable properties, basalt fiber represents the future of environmentally conscious construction while delivering exceptional performance in demanding applications.",
      benefits: [
        "100% natural and environmentally friendly",
        "Excellent chemical and alkali resistance",
        "Superior thermal stability (-260°C to +700°C)",
        "Non-toxic and non-carcinogenic",
        "Better fatigue resistance than glass fiber",
        "Recyclable and sustainable construction material"
      ],
      technicalSpecs: [
        { spec: "Material", value: "Natural Basalt Rock" },
        { spec: "Length", value: "6mm, 12mm, 18mm, 24mm" },
        { spec: "Diameter", value: "13-20 microns" },
        { spec: "Tensile Strength", value: "≥ 3000 MPa" },
        { spec: "Elastic Modulus", value: "89-110 GPa" },
        { spec: "Elongation", value: "3.15%" },
        { spec: "Operating Temperature", value: "-260°C to +700°C" }
      ],
      applications: [
        "Marine and coastal structures",
        "Chemical plant construction",
        "High-temperature applications",
        "Road construction and repair",
        "Bridge construction and rehabilitation",
        "Sustainable building projects"
      ],
      dosage: [
        { application: "General Construction", dosage: "1.0 - 2.0 kg/m³" },
        { application: "Marine Structures", dosage: "2.0 - 3.0 kg/m³" },
        { application: "Road Construction", dosage: "1.5 - 2.5 kg/m³" },
        { application: "High-Temperature", dosage: "2.5 - 4.0 kg/m³" }
      ]
    },
    {
      slug: "glass-fiber",
      name: "Glass Fiber",
      category: "glass-fiber",
      description: "Advanced Alkali-Resistant Glass Reinforcement",
      extraLine: "CemFIL Glass Fibers - Precision Engineering",
      logoImg: ["/images/cemfil-logo.png"],
      image: "/images/glass-fiber-p.png",
      overview: "Glass Fiber reinforcement technology utilizes alkali-resistant glass compositions specifically formulated for cement-based applications. These fibers provide excellent tensile strength, impact resistance, and dimensional stability while maintaining long-term durability in alkaline concrete environments. The advanced zirconia-enriched composition ensures consistent performance and extended service life.",
      benefits: [
        "High tensile strength and impact resistance",
        "Excellent alkali resistance for long-term durability",
        "Uniform distribution throughout concrete mix",
        "Improves flexural and impact strength",
        "Reduces plastic shrinkage and settlement cracks",
        "Lightweight and easy to handle"
      ],
      technicalSpecs: [
        { spec: "Material", value: "Alkali-Resistant Glass" },
        { spec: "Length", value: "6mm, 12mm, 18mm" },
        { spec: "Diameter", value: "14 microns" },
        { spec: "Tensile Strength", value: "≥ 1700 MPa" },
        { spec: "Elastic Modulus", value: "72 GPa" },
        { spec: "Zirconia Content", value: "≥ 16%" },
        { spec: "Alkali Resistance", value: "Excellent" }
      ],
      applications: [
        "GFRC panels and architectural elements",
        "Thin-section concrete applications",
        "Repair and rehabilitation works",
        "Decorative concrete and facades",
        "Lightweight concrete panels",
        "Spray-applied concrete systems"
      ],
      dosage: [
        { application: "GFRC Panels", dosage: "2.0 - 5.0 kg/m³" },
        { application: "Repair Mortars", dosage: "1.0 - 2.0 kg/m³" },
        { application: "Thin Sections", dosage: "2.5 - 4.0 kg/m³" },
        { application: "Spray Concrete", dosage: "1.5 - 3.0 kg/m³" }
      ]
    }
  ]
};

export default function ProductsContentPage() {
  const [productsData, setProductsData] = useState(DEFAULT_PRODUCTS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const loadData = async () => {
    setLoading(true);

    try {
      // Load products from database
      // TODO: Implement products loading from database
    } catch (error) {
      console.error('Error loading data:', error);
      setMessage('Error loading data: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const setField = (section, key, value) => {
    setProductsData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value
      }
    }));
  };

  const setProductField = (productIndex, field, value) => {
    setProductsData(prev => ({
      ...prev,
      products: prev.products.map((product, index) => 
        index === productIndex 
          ? { ...product, [field]: value }
          : product
      )
    }));
  };

  const setTechnicalSpec = (productIndex, specIndex, field, value) => {
    setProductsData(prev => ({
      ...prev,
      products: prev.products.map((product, index) => 
        index === productIndex 
          ? {
              ...product,
              technicalSpecs: product.technicalSpecs.map((spec, sIndex) => 
                sIndex === specIndex 
                  ? { ...spec, [field]: value }
                  : spec
              )
            }
          : product
      )
    }));
  };

  const addTechnicalSpec = (productIndex) => {
    setProductsData(prev => ({
      ...prev,
      products: prev.products.map((product, index) => 
        index === productIndex 
          ? {
              ...product,
              technicalSpecs: [...product.technicalSpecs, { spec: "", value: "" }]
            }
          : product
      )
    }));
  };

  const removeTechnicalSpec = (productIndex, specIndex) => {
    setProductsData(prev => ({
      ...prev,
      products: prev.products.map((product, index) => 
        index === productIndex 
          ? {
              ...product,
              technicalSpecs: product.technicalSpecs.filter((_, sIndex) => sIndex !== specIndex)
            }
          : product
      )
    }));
  };

  const setDosage = (productIndex, dosageIndex, field, value) => {
    setProductsData(prev => ({
      ...prev,
      products: prev.products.map((product, index) => 
        index === productIndex 
          ? {
              ...product,
              dosage: product.dosage.map((dose, dIndex) => 
                dIndex === dosageIndex 
                  ? { ...dose, [field]: value }
                  : dose
              )
            }
          : product
      )
    }));
  };

  const addDosage = (productIndex) => {
    setProductsData(prev => ({
      ...prev,
      products: prev.products.map((product, index) => 
        index === productIndex 
          ? {
              ...product,
              dosage: [...product.dosage, { application: "", dosage: "" }]
            }
          : product
      )
    }));
  };

  const removeDosage = (productIndex, dosageIndex) => {
    setProductsData(prev => ({
      ...prev,
      products: prev.products.map((product, index) => 
        index === productIndex 
          ? {
              ...product,
              dosage: product.dosage.filter((_, dIndex) => dIndex !== dosageIndex)
            }
          : product
      )
    }));
  };

  const setArrayField = (productIndex, field, index, value) => {
    setProductsData(prev => ({
      ...prev,
      products: prev.products.map((product, pIndex) => 
        pIndex === productIndex 
          ? {
              ...product,
              [field]: product[field].map((item, iIndex) => 
                iIndex === index ? value : item
              )
            }
          : product
      )
    }));
  };

  const addArrayItem = (productIndex, field) => {
    setProductsData(prev => ({
      ...prev,
      products: prev.products.map((product, index) => 
        index === productIndex 
          ? {
              ...product,
              [field]: [...product[field], ""]
            }
          : product
      )
    }));
  };

  const removeArrayItem = (productIndex, field, itemIndex) => {
    setProductsData(prev => ({
      ...prev,
      products: prev.products.map((product, index) => 
        index === productIndex 
          ? {
              ...product,
              [field]: product[field].filter((_, iIndex) => iIndex !== itemIndex)
            }
          : product
      )
    }));
  };

  const addProduct = () => {
    const newProduct = {
      slug: "",
      name: "",
      category: "",
      bgImage: "",
      description: "",
      extraLine: "",
      logoImg: [""],
      image: "",
      overview: "",
      benefits: [""],
      technicalSpecs: [{ spec: "", value: "" }],
      applications: [""],
      dosage: [{ application: "", dosage: "" }]
    };

    setProductsData(prev => ({
      ...prev,
      products: [...prev.products, newProduct]
    }));
  };

  const removeProduct = (productIndex) => {
    if (window.confirm('Are you sure you want to remove this product?')) {
      setProductsData(prev => ({
        ...prev,
        products: prev.products.filter((_, index) => index !== productIndex)
      }));
    }
  };

  const clearAllProducts = () => {
    if (window.confirm('Are you sure you want to clear all products? This action cannot be undone.')) {
      setProductsData({ products: [] });
    }
  };

  // API helper functions
  const saveProduct = async (productData) => {
    try {
      console.log('Creating product:', productData.name);
      const response = await createProduct(productData);
      console.log('Create response:', response);
      return response;
    } catch (error) {
      console.error('Error in saveProduct:', error);
      throw error;
    }
  };

  const updateProductById = async (productId, productData) => {
    try {
      console.log('Updating product ID:', productId);
      const response = await updateProduct(productId, productData);
      console.log('Update response:', response);
      return response;
    } catch (error) {
      console.error('Error in updateProductById:', error);
      throw error;
    }
  };

  const saveProducts = async () => {
    setSaving(true);
    setMessage("");

    try {
      console.log('🚀 Starting batch save of', productsData.products.length, 'products');

      for (let i = 0; i < productsData.products.length; i++) {
        const product = productsData.products[i];
        console.log(`\n📦 Processing product ${i + 1}/${productsData.products.length}: ${product.name} (${product.slug})`);

        if (product._id) {
          console.log(`🔄 Updating existing product: ${product.name}`);
          try {
            await updateProductById(product._id, product);
            console.log(`✅ Updated product: ${product.name}`);
          } catch (updateError) {
            console.error(`❌ Failed to update product "${product.name}":`, updateError);
            throw updateError;
          }
        } else {
          const errorMessage = `Failed to save product "${product.name}": ${error.message || 'Unknown error'}`;
          setMessage(errorMessage);
          alert(errorMessage);
        }
      }

      setMessage('All products saved successfully!');
      alert('All products saved successfully!');
      await loadData(); // Reload the data after saving
    } catch (error) {
      console.error('Error in saveProducts:', error);
      const errorMessage = `Failed to save products: ${error.message || 'Unknown error'}`;
      setMessage(errorMessage);
      alert(errorMessage);
    } finally {
      setSaving(false);
    }
  };

  const saveIndividualProduct = async (productIndex) => {
    try {
      const product = productsData.products[productIndex];
      console.log(`Saving individual product: ${product.name} (${product.slug})`);

      if (product._id) {
        console.log(`Updating existing product: ${product.name}`);
        await updateProductById(product._id, product);
        console.log(`✅ Updated product: ${product.name}`);
      } else {
        // Check if product exists by slug
        try {
          const existingProduct = await findProductBySlug(product.slug);
          if (existingProduct && existingProduct.data && existingProduct.data.product && existingProduct.data.product._id) {
            console.log(`Product exists, updating instead: ${product.name}`);
            await updateProductById(existingProduct.data.product._id, product);
            console.log(`✅ Updated existing product: ${product.name}`);
          } else {
            console.log(`Creating new product: ${product.name}`);
            const savedProduct = await saveProduct(product);
            console.log(`✅ Created new product: ${product.name}`);
          }
        } catch (findError) {
          console.log(`Creating product after find failure: ${product.name}`);
          const savedProduct = await saveProduct(product);
          console.log(`✅ Created product: ${product.name}`);
        }
      }

      alert(`Product "${product.name}" saved successfully!`);
    } catch (error) {
      console.error(`❌ Error saving product "${product.name}":`, error);
      alert(`Failed to save product "${product.name}": ${error.message || 'Unknown error'}`);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-2xl font-semibold mb-4">Products Content Management</h1>

      <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Products ({productsData.products.length})</h2>
            <div className="flex gap-2">
              <button
                onClick={clearAllProducts}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                disabled={saving}
              >
                Clear All Products
              </button>
              <button
                onClick={addProduct}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                Add New Product
              </button>
            </div>
          </div>

          {productsData.products.map((product, index) => (
            <details key={index} className="border rounded-lg mb-4 bg-white">
              <summary className="px-4 py-3 cursor-pointer font-semibold">
                {product.name} ({product.slug})
                <div className="float-right flex gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      saveIndividualProduct(index);
                    }}
                    className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
                  >
                    Save
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeProduct(index);
                    }}
                    className="text-red-600 hover:text-red-800 text-sm"
                  >
                    Remove
                  </button>
                </div>
              </summary>
              <div className="p-4 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                    <input
                      type="text"
                      value={product.name}
                      onChange={(e) => setProductField(index, 'name', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Slug</label>
                    <input
                      type="text"
                      value={product.slug}
                      onChange={(e) => setProductField(index, 'slug', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                    <input
                      type="text"
                      value={product.category}
                      onChange={(e) => setProductField(index, 'category', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Background Image</label>
                    <input
                      type="text"
                      value={product.bgImage}
                      onChange={(e) => setProductField(index, 'bgImage', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <input
                    type="text"
                    value={product.description}
                    onChange={(e) => setProductField(index, 'description', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Extra Line</label>
                  <input
                    type="text"
                    value={product.extraLine}
                    onChange={(e) => setProductField(index, 'extraLine', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Product Image</label>
                    <input
                      type="text"
                      value={product.image}
                      onChange={(e) => setProductField(index, 'image', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Overview</label>
                  <textarea
                    value={product.overview}
                    onChange={(e) => setProductField(index, 'overview', e.target.value)}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Logo Images */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Logo Images</label>
                  {product.logoImg.map((logo, logoIndex) => (
                    <div key={logoIndex} className="flex gap-2 mb-2">
                      <input
                        type="text"
                        value={logo}
                        onChange={(e) => setArrayField(index, 'logoImg', logoIndex, e.target.value)}
                        placeholder="Logo image URL"
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <button
                        onClick={() => removeArrayItem(index, 'logoImg', logoIndex)}
                        className="px-3 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
                        disabled={product.logoImg.length === 1}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={() => addArrayItem(index, 'logoImg')}
                    className="px-3 py-2 bg-green-500 text-white rounded-md hover:bg-green-600"
                  >
                    Add Logo
                  </button>
                </div>

                {/* Benefits */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Benefits</label>
                  {product.benefits.map((benefit, benefitIndex) => (
                    <div key={benefitIndex} className="flex gap-2 mb-2">
                      <input
                        type="text"
                        value={benefit}
                        onChange={(e) => setArrayField(index, 'benefits', benefitIndex, e.target.value)}
                        placeholder="Benefit description"
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <button
                        onClick={() => removeArrayItem(index, 'benefits', benefitIndex)}
                        className="px-3 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
                        disabled={product.benefits.length === 1}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={() => addArrayItem(index, 'benefits')}
                    className="px-3 py-2 bg-green-500 text-white rounded-md hover:bg-green-600"
                  >
                    Add Benefit
                  </button>
                </div>

                {/* Technical Specs */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Technical Specifications</label>
                  {product.technicalSpecs.map((spec, specIndex) => (
                    <div key={specIndex} className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-2">
                      <input
                        type="text"
                        value={spec.spec}
                        onChange={(e) => setTechnicalSpec(index, specIndex, 'spec', e.target.value)}
                        placeholder="Specification name"
                        className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={spec.value}
                          onChange={(e) => setTechnicalSpec(index, specIndex, 'value', e.target.value)}
                          placeholder="Specification value"
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <button
                          onClick={() => removeTechnicalSpec(index, specIndex)}
                          className="px-3 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
                          disabled={product.technicalSpecs.length === 1}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                  <button
                    onClick={() => addTechnicalSpec(index)}
                    className="px-3 py-2 bg-green-500 text-white rounded-md hover:bg-green-600"
                  >
                    Add Technical Spec
                  </button>
                </div>

                {/* Applications */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Applications</label>
                  {product.applications.map((application, appIndex) => (
                    <div key={appIndex} className="flex gap-2 mb-2">
                      <input
                        type="text"
                        value={application}
                        onChange={(e) => setArrayField(index, 'applications', appIndex, e.target.value)}
                        placeholder="Application description"
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <button
                        onClick={() => removeArrayItem(index, 'applications', appIndex)}
                        className="px-3 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
                        disabled={product.applications.length === 1}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={() => addArrayItem(index, 'applications')}
                    className="px-3 py-2 bg-green-500 text-white rounded-md hover:bg-green-600"
                  >
                    Add Application
                  </button>
                </div>

                {/* Dosage */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Dosage Guidelines</label>
                  {product.dosage.map((dose, doseIndex) => (
                    <div key={doseIndex} className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-2">
                      <input
                        type="text"
                        value={dose.application}
                        onChange={(e) => setDosage(index, doseIndex, 'application', e.target.value)}
                        placeholder="Application type"
                        className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={dose.dosage}
                          onChange={(e) => setDosage(index, doseIndex, 'dosage', e.target.value)}
                          placeholder="Dosage amount"
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <button
                          onClick={() => removeDosage(index, doseIndex)}
                          className="px-3 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
                          disabled={product.dosage.length === 1}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                  <button
                    onClick={() => addDosage(index)}
                    className="px-3 py-2 bg-green-500 text-white rounded-md hover:bg-green-600"
                  >
                    Add Dosage
                  </button>
                </div>
              </div>
            </details>
          ))}

          <div className="mt-6 flex gap-4">
            <button
              onClick={saveProducts}
              disabled={saving}
              className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 disabled:bg-gray-400"
            >
              {saving ? 'Saving...' : 'Save All Products'}
            </button>
          </div>
        </div>

      {message && (
        <div className={`mt-4 p-4 rounded-md ${message.includes('successfully') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {message}
        </div>
      )}
    </div>
  );
}
