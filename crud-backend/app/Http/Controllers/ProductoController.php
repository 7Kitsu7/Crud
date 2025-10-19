<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Producto;

class ProductoController extends Controller
{
    public function index()
    {
        $ListaProducto = Producto::with(['categoria'])->where('estado', '=', '1')->get();
        return response()->json($ListaProducto);
    }

    public function store(Request $request)
    {
        try {
            $producto = new Producto();
            $producto->descripcion = $request->descripcion;
            $producto->idcategoria = $request->idcategoria;
            $producto->precio = $request->precio;
            $producto->cantidad = $request->cantidad;
            $producto->estado = 1;
            $producto->save();

            return response()->json([
                'descripcion' => $producto->descripcion,
                'idcategoria' => $producto->idcategoria,
                'precio' => $producto->precio,
                'cantidad' => $producto->cantidad,
                'created' => true
            ]);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error fatal - ' . $e->getMessage()], 500);
        }
    }

    public function show($id)
    {
        return Producto::with(['categoria'])->find($id);
    }

    public function update(Request $request, $id)
    {
        $producto = Producto::findOrFail($id);
        $producto->update($request->all());
        return $producto;
    }

    // 🔥 NUEVO MÉTODO PARA ELIMINAR
    public function destroy($id)
    {
        try {
            $producto = Producto::findOrFail($id);
            $producto->estado = 0; // Eliminación lógica
            $producto->save();
            
            return response()->json(['message' => 'Producto eliminado correctamente']);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al eliminar producto'], 500);
        }
    }
}