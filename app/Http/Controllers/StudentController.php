<?php

namespace App\Http\Controllers;

use App\Models\Student;
use Illuminate\Http\Request;

class StudentController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
        $student=Student::all();
        return response()->json($student, 200);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //

    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
        $request->validate([
            'name'=>'required|string|max:255',
            'email'=>'required|string|email|max:255|unique:students',
            'course'=>'required|string|max:255'
        ]);
        $student=Student::create([
            'name'=>$request->name,
            'email'=>$request->email,
            'course'=>$request->course
        ]);
        return response()->json(['message' => 'Student created successfully', 'student' => $student], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show($id)
    {
        //
        $student=Student::find($id);
        return response()->json($student, 200);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit($id)
    {
        //
        
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
        //
        $student = Student::find($id);
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:students,email,' . $student->id,
            'course' => 'required|string|max:255'
        ]);
        $student->update([
            'name' => $request->name,
            'email' => $request->email,
            'course' => $request->course
        ]);
        return response()->json(['message' => 'Student updated successfully', 'student' => $student], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        //
        $student=Student::find($id);
        $student->delete();
        return response()->json(['message' => 'Student deleted successfully'], 200 );
    }
}
