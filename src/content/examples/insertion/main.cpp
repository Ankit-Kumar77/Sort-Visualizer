#include <iostream>
#include <utility>
#include <vector>

void insertionSort(std::vector<int>& a) {
    int n = static_cast<int>(a.size());
    for (int i = 1; i < n; i++) {
        int j = i;
        while (j > 0 && a[j - 1] > a[j]) {
            std::swap(a[j - 1], a[j]);
            j--;
        }
    }
}

int main() {
    std::vector<int> values = {1, 2, 3, 5, 4, 6};
    insertionSort(values);
    for (int value : values) {
        std::cout << value << ' ';
    }
    std::cout << '\n';
}
