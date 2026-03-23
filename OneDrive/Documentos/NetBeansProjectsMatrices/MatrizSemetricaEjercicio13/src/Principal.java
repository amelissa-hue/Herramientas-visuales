
public class Principal {
    public static void main(String[] args) {
        
       int n = 5; // tamaño de la matriz
        Matriz matrix = new Matriz(n);

        matrix.printMatrix();
        matrix.printCorners();

        if (matrix.isSymmetric()) {
            System.out.println("La matriz es simétrica.");
        } else {
            System.out.println("La matriz NO es simétrica.");
        }  
 
    }
    
}
