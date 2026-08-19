import {
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Typography
} from "@mui/material";
import { IProduct } from "../../model/IProduct";
import { AddShoppingCart } from "@mui/icons-material";
import SearchIcon from "@mui/icons-material/Search";
import { Link } from "react-router-dom"; // ✅ Doğru import
import { useState } from "react";
import requests from "../../api/request";

interface props {
  product: IProduct;
}

export default function Product({ product }: props) {
  const [loading, setLoading] = useState(false);

  function handleAddItem(productId: number) {
    setLoading(true);

    requests.Cart.addItem(productId)
      .then(cart => console.log(cart))
      .catch(error => console.log(error))
      .finally(() => setLoading(false));
  }

  return (
    <Card>
      <CardMedia
        sx={{ height: 160, backgroundSize: "contain" }}
        image={`http://localhost:5024/images/${product.imageUrl}`}
      />
      <CardContent>
        <Typography gutterBottom variant="h6" component="h2" color="text.secondary">
          {product.name}
        </Typography>
        <Typography color="secondary">
          {(product.price / 100).toFixed(2)}₺
        </Typography>
      </CardContent>
      <CardActions>
        <Button
          variant="outlined"
          size="small"
          color="success"
          startIcon={<AddShoppingCart />}
          onClick={() => handleAddItem(product.id)}
          disabled={loading}
        >
          {loading ? "Ekleniyor..." : "Sepete Ekle"}
        </Button>

        <Button
          component={Link}
          to={`/catalog/${product.id}`}
          variant="outlined"
          size="small"
          color="primary"
          startIcon={<SearchIcon />}
        >
          Ürünü İncele
        </Button>
      </CardActions>
    </Card>
  );
}