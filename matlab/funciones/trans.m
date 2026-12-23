function T = trans(x, y, z)
% Desplazamiento de x, y, z milímetros, en matriz 4x4
T = [1 0 0 x; 0 1 0 y; 0 0 1 z; 0 0 0 1];
end
