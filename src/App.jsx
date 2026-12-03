import { useState, useEffect } from "react";
import Handlebars from "handlebars";
import "./App.css";

// Register the custom helper before the component renders
Handlebars.registerHelper("formatCurrency", function (price) {
  return "$" + Number(price).toFixed(2);
});

// Handlebars template string
const templateSource = `
  <div class="card">
    <h2>{{title}}</h2>
    <p class="price">{{formatCurrency price}} ({{discountPercentage}}% off)</p>
    <div class="tags">
      {{#each tags}}
        <span class="tag {{#if @first}}first-tag{{/if}}">{{this}}</span>
      {{/each}}
    </div>
  </div>
`;

const compileTemplate = Handlebars.compile(templateSource);

export default function App() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/products/1")
      .then((res) => res.json())
      .then((data) => {
        setProduct({
          title: data.title,
          price: data.price,
          discountPercentage: data.discountPercentage,
          tags: data.tags,
        });
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  const html = compileTemplate(product);

  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}