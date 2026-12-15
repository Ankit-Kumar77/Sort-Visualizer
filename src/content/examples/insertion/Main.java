import java.util.Arrays;

public class Main {
    static void insertionSort(int[] a) {
        int n = a.length;
        for (int i = 1; i < n; i++) {
            int j = i;
            while (j > 0 && a[j - 1] > a[j]) {
                swap(a, j - 1, j);
                j--;
            }
        }
    }

    static void swap(int[] a, int i, int j) {
        int temp = a[i];
        a[i] = a[j];
        a[j] = temp;
    }

    public static void main(String[] args) {
        int[] values = {1, 2, 3, 5, 4, 6};
        insertionSort(values);
        System.out.println(Arrays.toString(values));
    }
}
