import React from 'react';
import { Link } from 'react-router-dom';
import SEO from './SEO';
import { TESSORA_PRODUCTS } from './productsData';
import './Products.css';

const productsStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'TESSORA Products',
    url: 'https://www.tesseractflexfuel.com/products',
    mainEntity: {
        '@type': 'ItemList',
        itemListElement: TESSORA_PRODUCTS.map((product, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
                '@type': 'Product',
                name: product.name,
                category: product.category,
                description: product.summary,
                brand: {
                    '@type': 'Brand',
                    name: 'TESSORA',
                },
                ...(product.specifications.length > 0 && {
                    additionalProperty: product.specifications.map((specification) => ({
                        '@type': 'PropertyValue',
                        name: specification.label,
                        value: specification.value,
                    })),
                }),
            },
        })),
    },
};

const Products = () => (
    <main className="product-details-page">
        <SEO
            title="TESSORA Products | Biodiesel B100, Lamp Oil & Glycerol"
            description="Explore TESSORA B100 biodiesel, Lamp Oil, Bio Speciality Coning Oil Blend, and Glycerol. View specifications and confirm suitability for renewable energy, industrial fuel, and oil applications."
            keywords="TESSORA products, biodiesel B100 specifications, B100 biodiesel, biofuel, fatty acid methyl ester, fatty acid methyl ester fuel, methyl ester, lamp oil, pooja oil, deepam oil, coning oil, coning oil blend, spinning oil, spindle oil, needle oil, bio-based lubricants, glycerol, renewable fuel, green fuel, renewable energy, industrial fuel"
            image="https://www.tesseractflexfuel.com/tessora-products.jpeg"
            url="https://www.tesseractflexfuel.com/products"
            structuredData={productsStructuredData}
        />

        <section className="product-page-hero">
            <div className="product-page-hero-copy">
                <span className="product-page-eyebrow">TESSORA by Tesseract Flex Fuel</span>
                <h1>Our Products</h1>
                <p>
                    Explore product specifications, intended applications, and potential
                    benefits across the TESSORA range.
                </p>
                <a className="product-page-hero-link" href="#product-details-list">
                    Explore the range
                    <span aria-hidden="true">↓</span>
                </a>
            </div>
            <div className="product-page-hero-image">
                <img
                    src="/tessora-products.jpeg"
                    alt="TESSORA Biodiesel B100, Lamp Oil, Bio Speciality Coning Oil Blend, and Glycerol"
                />
            </div>
        </section>

        <div className="product-information-note" role="note">
            <strong>Product information:</strong> The listed values were provided by
            Tesseract Flex Fuel. Confirm test methods and current product documentation
            with our team. Uses and benefits are general draft guidance; check product
            suitability against the applicable specifications and equipment instructions.
        </div>

        <section className="product-details-list" id="product-details-list" aria-label="TESSORA product details">
            {TESSORA_PRODUCTS.map((product, index) => (
                <article className="product-detail-card" id={product.slug} key={product.slug}>
                    <header className="product-detail-header">
                        <div>
                            <span className="product-page-eyebrow">
                                Product {String(index + 1).padStart(2, '0')} · {product.category}
                            </span>
                            <h2>{product.name}</h2>
                            <p>{product.summary}</p>
                        </div>
                    </header>

                    <div className="product-detail-content">
                        <section className="product-specifications" aria-labelledby={`${product.slug}-specs`}>
                            <h3 id={`${product.slug}-specs`}>Specifications</h3>
                            {product.specifications.length > 0 ? (
                                <dl>
                                    {product.specifications.map((specification) => (
                                        <div className="product-specification-row" key={specification.label}>
                                            <dt>{specification.label}</dt>
                                            <dd>{specification.value}</dd>
                                        </div>
                                    ))}
                                </dl>
                            ) : (
                                <p className="product-specifications-pending">
                                    Specification details will be added when confirmed.
                                </p>
                            )}
                        </section>

                        <div className="product-application-grid">
                            <section className="product-application-panel">
                                <h3>Typical Uses</h3>
                                <ul>
                                    {product.uses.map((use) => <li key={use}>{use}</li>)}
                                </ul>
                            </section>
                            <section className="product-application-panel product-benefits-panel">
                                <h3>Potential Benefits</h3>
                                <ul>
                                    {product.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
                                </ul>
                            </section>
                        </div>
                    </div>
                </article>
            ))}
        </section>

        <section className="product-search-guidance" aria-labelledby="product-search-guidance-title">
            <h2 id="product-search-guidance-title">Find the right TESSORA product</h2>
            <p>
                Looking for pooja oil or deepam oil? Review the Lamp Oil specifications
                and confirm that it is suitable for your lamp and intended use before
                purchasing.
            </p>
            <p>
                For textile applications, TESSORA lists a Bio Speciality Coning Oil
                Blend. If you are searching for coning oil, spinning oil, spindle oil,
                needle oil, or bio-based lubricants, contact us to confirm suitability
                for your material, process, and equipment.
            </p>
            <p>
                TESSORA Biodiesel B100 is a renewable fuel. Industrial fuel applications
                should follow applicable fuel standards and equipment-maker guidance.
            </p>
        </section>

        <section className="product-contact-cta">
            <div>
                <span className="product-page-eyebrow">Need more information?</span>
                <h2>Talk to our team about TESSORA products.</h2>
                <p>Contact us for product guidance and the latest specification information.</p>
            </div>
            <Link to="/contact" className="product-contact-link">Contact Us</Link>
        </section>
    </main>
);

export default Products;
