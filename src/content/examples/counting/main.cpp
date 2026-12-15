#include <iostream>
#include <vector>

void countingSort(std::vector<int>& a) {
    // Use nonnegative integers with a small key range.
    int largest = 0;
    for (int value : a) {
        if (value > largest) largest = value;
    }
    std::vector<int> counts(largest + 1);
    for (int value : a) counts[value]++;
    for (int k = 1; k <= largest; k++) {
        counts[k] += counts[k - 1];
    }

    int n = static_cast<int>(a.size());
    std::vector<int> output(n);
    for (int i = n - 1; i >= 0; i--) {
        output[--counts[a[i]]] = a[i];
    }
    for (int i = 0; i < n; i++) {
        a[i] = output[i];
    }
}

int main() {
    std::vector<int> values = {3, 1, 2, 3, 1};
    countingSort(values);
    for (int value : values) {
        std::cout << value << ' ';
    }
    std::cout << '\n';
}
