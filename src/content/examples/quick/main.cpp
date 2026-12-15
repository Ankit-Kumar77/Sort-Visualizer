#include <iostream>
#include <utility>
#include <vector>

void quickRange(std::vector<int>& a, int lo, int hi) {
    if (lo >= hi) return;
    int pivot = a[hi];
    int p = lo;
    for (int j = lo; j < hi; j++) {
        if (a[j] < pivot) {
            if (p != j) std::swap(a[p], a[j]);
            p++;
        }
    }
    if (p != hi) std::swap(a[p], a[hi]);
    quickRange(a, lo, p - 1);
    quickRange(a, p + 1, hi);
}

void quickSort(std::vector<int>& a) {
    quickRange(a, 0, static_cast<int>(a.size()) - 1);
}

int main() {
    std::vector<int> values = {1, 2, 3, 4, 5};
    quickSort(values);
    for (int value : values) {
        std::cout << value << ' ';
    }
    std::cout << '\n';
}
