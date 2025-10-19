<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Categoria;

class CategoriaController extends Controller
{
    public function index()
    {
        $ListaCategoria = Categoria::where('estado', '=', '1')->get();
        return response()->json($ListaCategoria);
    }

    public function store(Request $request)
    {
        try {
            $categoria = new Categoria();
            $categoria->descripcion = $request->descripcion;
            $categoria->estado = 1;
            $categoria->save();

            return response()->json([
                'idcategoria' => $categoria->idcategoria,
                'descripcion' => $categoria->descripcion,
                'estado' => $categoria->estado,
                'created' => true
            ], 201); // Agregué código 201 para creación exitosa
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al crear categoría - ' . $e->getMessage()], 500);
        }
    }

    public function show($id)
    {
        $categoria = Categoria::find($id);
        if (!$categoria) {
            return response()->json(['error' => 'Categoría no encontrada'], 404);
        }
        return response()->json($categoria);
    }

    public function update(Request $request, $id)
    {
        try {
            $categoria = Categoria::findOrFail($id);
            $categoria->update($request->all());
            return response()->json($categoria);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al actualizar categoría'], 500);
        }
    }

    public function destroy($id)
    {
        try {
            $categoria = Categoria::findOrFail($id);
            $categoria->estado = 0;
            $categoria->save();
            
            return response()->json(['message' => 'Categoría eliminada correctamente']);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al eliminar categoría'], 500);
        }
    }
}