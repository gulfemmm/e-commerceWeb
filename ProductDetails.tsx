import {
  CircularProgress,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Typography,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { IProduct } from "../../model/IProduct";
import requests from "../../api/request";

export default function ProductDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<IProduct | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    setLoading(true);
    requests.Catalog.details(Number(id))
      .then((data) => {
        setProduct(data);
      })
      .catch((error) => {
        if (error.response?.status === 404) {
          console.error("Ürün bulunamadı.");
        } else {
          console.error("Sunucu hatası:", error);
        }
        setProduct(null);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <CircularProgress />;

  if (!product)
    return (
      <Typography variant="h5" color="error">
        Ürün bulunamadı veya yüklenemedi.
      </Typography>
    );

  return (
    <Grid container spacing={6}>
      <Grid size={{ xs: 12, md: 5,lg: 4,xl: 3,sm:6 }}>
        <img
          src={`http://localhost:5024/images/${product.imageUrl}`}
          alt={product.name}
          style={{ width: "100%" }}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 5,lg: 4,xl: 3,sm:6 }}>
        <Typography variant="h3">{product.name}</Typography>
        <Divider sx={{ mb: 2 }} />
        <Typography variant="h4" color="secondary">
          {(product.price / 100).toFixed(2)}₺
        </Typography>
        <TableContainer>
          <Table>
            <TableBody>
              <TableRow>
                <TableCell>Kedi İsmi</TableCell>
                <TableCell>{product.name}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Kedi Açıklaması</TableCell>
                <TableCell>{product.description}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Stok</TableCell>
                <TableCell>{product.stock}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Grid>
    </Grid>
  );
}
